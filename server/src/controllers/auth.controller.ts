import { NextFunction, Request, Response } from "express"
import User from "../models/user.model";
import { generateOtp } from "../utils/generate-otp";
import { sendEmailOTP, sendSMSOTP } from "../utils/send-otp";
import { compareHashedPassword, hashPassword } from "../utils/hash";
import { decryptString, encryptString, generateTokens } from "../utils/jwt-token";
import xss from 'xss'
import { emailOrPhone, emailSchema, passwordSchema, phoneSchema } from "../validations/auth.validation";
import OTP from "../models/otp.model";
import { UserSchemaType } from "../types/schema";
import Profile from "../models/profile.model";
import Group from '../models/group.model';
import { Follow } from "../models/follow.model";
import Job from "../models/job.model";


export const signIn = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {

        // Extract data from the body
        const { password } = req.body

        // Identify as email or phone
        const { email, phone } = emailOrPhone(req.body.emailOrPhone)

        // Checks
        if (!(email || phone) || !password) {
            res.status(400).json({ message: "Email/Phone number and password are required." });
            return;
        }

        let user;
        if (email) user = await User.findOne({ email })
        if (!user && phone) user = await User.findOne({ phone })

        if (!user) {
            res.status(400).json({ message: "Invalid Credentials." });
            return;
        }

        // Verify the password
        const isMatch = await compareHashedPassword(password, user?.password)
        if (!isMatch) {
            res.status(400).json({ message: "Invalid Credentials." })
            return;
        }

        // Generate JWT token
        const { accessToken, refreshToken } = generateTokens({ userId: user?._id, role: user?.role || null })

        // Set refresh token in the cookies
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(201).json({
            success: true,
            message: "Login successful",
            accessToken,
            user: {
                id: user._id,
                email: user?.email,
                phone: user?.phone
            }
        });
    } catch (error) {
        console.error("Error in sign in :", error)
        next(error)
    }
}

// Send OTP
export const requestOTP = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {

        // Identify as email or phone
        const { email, phone } = emailOrPhone(req.body.emailOrPhone)

        if (!email && !phone) {
            res.status(400).json({ message: "Either a valid email or a valid phone number is required to verify OTP." });
            return;
        }

        if (email) {
            emailSchema.parse(email);
        } else if (phone) {
            phoneSchema.parse(phone);
        }

        if ((email && email !== req.body.emailOrPhone) || (phone && phone !== req.body.emailOrPhone)) {
            res.status(400).json({ error: "Suspicious characters detected." });
            return;
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            provider: 'Credentials',
            ...(email ? { email } : { phone }),
        });


        if (existingUser) {
            res.status(409).json({
                message: "User already exists. Please sign in."
            });
            return;
        }

        // Wait 2 mins before generating next otp
        const existingOTP = await OTP.findOne({ emailOrPhone: email || phone })

        if (existingOTP) {
            const cooldownMinutes = 2;
            const now = new Date();

            const otpCreatedAt = new Date(existingOTP?.otp_created_at);

            if (otpCreatedAt && !isNaN(otpCreatedAt.getTime())) {
                const timeDiff = (now.getTime() - otpCreatedAt.getTime()) / (1000 * 60);
                if (timeDiff < cooldownMinutes) {
                    const waitTime = Math.ceil(cooldownMinutes - timeDiff);
                    res.status(429).json({ message: `Please wait ${waitTime} minute${waitTime > 1 ? 's' : ''} before requesting a new OTP.` });
                    return;
                }
            }
        }


        // Generate OTP
        const otp = generateOtp();

        // Store the OTP in the Database
        await OTP.updateOne(
            { emailOrPhone: email || phone },
            {
                $set: {
                    otp,
                    otp_created_at: new Date(),
                    is_verified: false
                }
            },
            {
                upsert: true,
            }
        );


        // Send OTP via email or phone 
        await (email ? sendEmailOTP({ email, otp }) : sendSMSOTP({ phone: phone!, otp }))

        const successMessage: string = email ? "email." : "phone number.";

        res.status(201).json({
            message: `OTP sent successfully. Please check your registered ${successMessage}`,
        });

    } catch (error) {
        console.error("Error in sending OTP :", error)
        next(error)
    }
};


// Verify OTP
export const verifyOTP = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        // Extract data from the body and sanitize it
        const otp = xss(req.body?.otp?.toString()?.trim() || null);

        // Identify as email or phone
        const { email, phone } = emailOrPhone(req.body?.emailOrPhone)

        if (!(email || phone)) {
            res.status(401).json({ message: "Unauthorized access." });
            return;
        }

        if (!otp) {
            res.status(400).json({ message: "OTP is required." });
            return;
        }

        // Find user with email and non-expired OTP
        const existingOTP = await OTP.findOneAndUpdate(
            {
                emailOrPhone: email || phone,
                otp,
                otp_created_at: {
                    $gt: new Date(Date.now() - 15 * 60 * 1000), // 15 mins
                },
            },
            {
                $set: {
                    is_verified: true,
                },
            },

        );


        if (!existingOTP) {
            res.status(400).json({
                message: "Invalid OTP or OTP has expired. Please request a new one."
            });
            return;
        }

        const encryptedVerification = encryptString({ otpId: existingOTP._id })

        console.log("encrypted opt", encryptedVerification)
        res.status(200).json({
            success: true,
            message: "Verification successfull!",
            encryptedOTP: encryptedVerification
        });

    } catch (error) {
        console.error("Error in verifying OTP :", error)
        next(error)
    }
};


// Sign Up function to register a new user
export const signUp = async (req: Request, res: Response, next: NextFunction): Promise<void> => {

    try {
        const { password, encryptedOTP } = req.body;

        if (!encryptedOTP) {
            res.status(400).json({ message: "Please verify the OTP." })
            return;
        }

        // Filter xss from the inputs
        const cleanedPassword = xss(req.body?.password?.toString()?.trim());

        // Identify as email or phone
        const { email, phone } = emailOrPhone(req.body?.emailOrPhone)

        // Validate password
        passwordSchema.parse(password);

        // Check if xss attack detected then return 
        if (cleanedPassword !== password) {
            res.status(400).json({ message: "Invalid password format or suspicious characters detected." });
            return;
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            provider: 'Credentials',
            ...(email ? { email } : { phone }),
        });


        if (existingUser) {
            res.status(409).json({
                message: "User already exists. Please sign in."
            });
            return;
        }

        // Decrypt OTP and verify
        let otpUser;
        try {
            const { otpId } = decryptString(encryptedOTP);
            if (otpId) {
                otpUser = await OTP.findOneAndDelete({
                    emailOrPhone: email || phone,
                    _id: otpId,
                });
            }
        } catch (err) {
            res.status(400).json({ message: "Request expired. Please request a new OTP." });
            return
        }


        if (!otpUser) {
            res.status(401).json({ message: "Unauthorized" })
            return;
        }


        const message: string = email ? "email." : "phone number.";

        if (!otpUser.is_verified) {
            res.status(400).json({ message: `Please verify your registered ${message}` })
            return;
        }
        // Hash the password
        const hashedPassword = await hashPassword(password)

        // Insert new user into the DB
        const userData: Partial<UserSchemaType> = {
            password: hashedPassword,
            provider: "Credentials",
        };

        if (email) userData.email = email;
        if (phone) userData.phone = phone;

        const user = new User(userData);

        const savedUser = await user.save();

        // Generate JWT token
        const { accessToken, refreshToken } = generateTokens({ userId: savedUser._id, role: null })

        // Set refresh token in the cookies
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(201).json({
            success: true,
            message: "Registration successful",
            accessToken,
            user: {
                id: user._id,
                email: user?.email,
                phone: user?.phone,
            }
        });

    } catch (error) {
        console.error("Error in sign up :", error)
        next(error)
    }
};

