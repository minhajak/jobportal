import React from "react";
import { ErrorAlert, SuccessAlert,Loading,Button,PasswordInput } from "../../../components";
import useResetPassword from "../hooks/useResetPassword";

const ResetPasswordForm: React.FC = () => {
  const {loading,confirmPassword,error,password,setConfirmPassword,setPassword,submit,success} = useResetPassword();
  
  <Loading loading={loading} />;

  return (
    <div className="flex items-center justify-center min-h-screen min-w-screen bg-forgotpassword-theme">
      <div className="w-screen md:max-w-lg lg:max-w-xl rounded-2xl min-h-[580px] sm:min-h-[340px] flex flex-col overflow-hidden">
        <div
          className="flex-grow p-4 pt-10 sm:p-6"
          style={{ background: "rgba(250, 249, 246, 1)" }}
        >
          <div className="flex flex-col h-full">
            <div className="mb-14">
              <h2 className="font-bold font-dmsans text-headline-black text-18">
                Reset Your Password?
              </h2>
              <p className="text-content-black font-dmsans text-14 pr-content">
                Enter your new password and confirm the password.
              </p>
            </div>

            <ErrorAlert message={error ?? undefined} />
            <SuccessAlert message={success ?? undefined} />

            <form onSubmit={submit} className="flex flex-col gap-3 mt-auto">
              <PasswordInput
                value={password}
                onChange={setPassword}
                label="Password"
                placeholder="password"
              />
              <PasswordInput
                value={confirmPassword}
                onChange={setConfirmPassword}
                label="Confirm Password"
                placeholder="confirm password"
              />
              <Button type="submit" disabled={loading} className="mt-4">
                {loading ? "Resetting..." : "Reset Password"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordForm;
