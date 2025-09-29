import type {
  ApiLoginResponse,
  ApiVerifyOpt,
  ForgotPasswordResponse,
  ResetPasswordResponse,
  VerifyResetTokenResponse,
} from "../types/authTypes";
import client from "./axios";

export const login = async (emailOrPhone: string, password: string) =>
  client.post<ApiLoginResponse>("/auth/sign-in", { emailOrPhone, password });

export const requestOtp = async (emailOrPhone: string) =>
  client.post("/auth/request-otp", {
    emailOrPhone,
  });

export const verifyOpt = async (emailOrPhone: string, otp: string) =>
  client.post<ApiVerifyOpt>("/auth/verify-otp", {
    emailOrPhone,
    otp,
  });

export const signUp = async (
  emailOrPhone: string,
  password: string,
  encryptedOTP: string
) => {
  client.post<ApiLoginResponse>("/auth/sign-up", {
    emailOrPhone,
    password,
    encryptedOTP,
  });
};

export const signout = async (token?: string) =>
  client.post("/auth/logout", { token });

export const forgotPassword = async (email: string) =>
  client.post<ForgotPasswordResponse>("/auth/forgot-password", { email });

export const verifyResetToken = async (token: string) =>
  client.post<VerifyResetTokenResponse>("/auth/verify-email-reset-token", {
    token,
  });

export const resetPassword = async (token: string, password: string) =>
  client.put<ResetPasswordResponse>("/auth/reset-password", {
    token,
    password,
  });
