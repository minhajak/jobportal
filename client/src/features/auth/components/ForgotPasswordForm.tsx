import React from "react";
import {
  ErrorAlert,
  SuccessAlert,
  Loading,
  BackButton,
  Button,
  TextInput,
} from "../../../components";
import useForgotPassword from "../hooks/useForgotPassword";

const ForgotPasswordForm: React.FC = () => {
  const { loading, handleSubmit, error, message, email, setEmail } =
    useForgotPassword();
  <Loading loading={loading} />;

  return (
    <div className="flex items-center justify-center min-h-screen min-w-screen bg-forgotpassword-theme">
      <div className="w-screen md:max-w-lg lg:max-w-xl rounded-2xl min-h-[580px] sm:min-h-[340px] flex flex-col overflow-hidden">
        <BackButton />
        <div
          className="flex-grow p-4 pt-10 sm:p-6"
          style={{ background: "rgba(250, 249, 246, 1)" }}
        >
          <div className="flex flex-col h-full">
            <div className="mb-14">
              <h2 className="font-bold font-dmsans text-headline-black text-18">
                Forgot Your Password?
              </h2>
              <p className="text-content-black font-dmsans text-14 pr-content">
                Enter your email address and we'll send you a link to reset your
                password
              </p>
            </div>

            <ErrorAlert message={error ?? undefined} />
            <SuccessAlert message={message ?? undefined} />

            <form
              className="flex flex-col gap-3 mt-auto"
              onSubmit={handleSubmit}
              noValidate
            >
              <TextInput
                id="email"
                label="Email"
                type="email"
                value={email}
                placeholder=" Enter your email"
                onChange={(v) => setEmail(v)}
                error={null}

              />

              <Button type="submit" disabled={loading} className="mt-5">
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
