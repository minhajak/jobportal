import { Request, Response } from "express";
import { oauth2Client } from "../config/googleconfig";
import User from "../models/user.model";
import { generateTokens } from "../utils/jwt-token";

export const googleLogin = async (
  req: Request,
  res: Response
): Promise<any> => {
  console.log("hai");
  try {
    const { code } = req.query;
    if (!code)
      return res
        .status(400)
        .json({ message: "Authorization code not provided." });

    console.log("oauth started - 1", code);
    const { tokens } = await oauth2Client.getToken(code as string)
    console.log("oauth started - 2 ");
    oauth2Client.setCredentials(tokens);

    console.log("oauth started - 3 ");
    const userRes = await fetch(
      `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${tokens.access_token}`
    );

    console.log("oauth started - 4 ");
    if (!userRes.ok) {
      console.error(
        "Failed to fetch user info from Google:",
        userRes.statusText
      );
      return res
        .status(500)
        .json({ message: "Failed to retrieve user information from Google." });
    }

    const googleUserInfo = await userRes.json();
    console.log("Info:", googleUserInfo);

    const { email, name, picture } = googleUserInfo;

    if (!email) {
      console.log("Google did not provide an email address.");
      return res
        .status(400)
        .json({ message: "Google did not provide an email address." });
    }

    // Find user
    let user = await User.findOne({ email, provider: "google" });

    if (!user) {
      // Create a new user if doesn't exist
      user = await User.create({
        email,
        provider: "google",
        is_email_verified: true,
      });
      console.log("New user created:", user);
    } else {
      console.log("Existing user found:", user);
    }

    const { accessToken, refreshToken } = generateTokens({
      role: user?.role || null,
      userId: user._id,
    });

    // Set refresh token in the cookies
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      accessToken,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (err: any) {
    console.error("Error in googleLogin Fn:", err?.message);
    return res
      .status(500)
      .json({ message: "Internal server error during Google login." });
  }
};
