import {
  Button,
  ErrorAlert,
  PasswordInput,
  SocialButtons,
  TextInput,
} from "../../../components";
import useSignUp from "../hooks/useSignUp";

export default function SignUp() {
  const {
    handleSubmit,
    errors,
    apiError,
    form,
    loading,
    setForm,
    verified,
    requested,
  } = useSignUp();

  return (
    <div>
      <div className="flex flex-col h-full">
        <div className="mb-4">
          <h2 className="font-bold text-headline-black text-18 md:text-[14px] font-dmsans">
            Create an account
          </h2>
          <p className="text-content-black text-14 pr-content">
            Build your profile, connect with peers, discover jobs.
          </p>
        </div>

        <ErrorAlert message={apiError ?? undefined} />

        <form
          className="flex flex-col gap-3"
          onSubmit={handleSubmit}
          noValidate
        >
          <TextInput
            id="emailOrPhone"
            label="Email or Phone"
            type="text"
            placeholder="Enter email or phone"
            value={form.emailOrPhone}
            onChange={(v) => setForm((s: any) => ({ ...s, emailOrPhone: v }))}
            error={errors.emailOrPhone}
            disabled={requested}
          />

          {requested && (
            <TextInput
              id="otp"
              label="OTP"
              type="text"
              placeholder="Enter OTP"
              value={form.otp ?? ""}
              onChange={(v) => setForm((s: any) => ({ ...s, otp: v }))}
              error={errors.otp}
            />
          )}
          {verified && (
            <div>
              <PasswordInput
                id="password"
                label="Password"
                placeholder=" password"
                value={form.password}
                onChange={(v) => setForm((s: any) => ({ ...s, password: v }))}
                error={errors.password}
              />

              <PasswordInput
                id="confirmPassword"
                label="Confirm Password"
                placeholder="confirm password"
                value={form.newPassword}
                onChange={(v) =>
                  setForm((s: any) => ({ ...s, newPassword: v }))
                }
                error={errors.newPassword}
              />

              <div className="flex items-center text-label-gary pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  className="opacity-30"
                  required
                />
                <label htmlFor="terms" className="ml-2">
                  <span className="font-medium font-dmsans text-black text-12">
                    I agree to the terms & conditions and Privacy policy
                  </span>
                </label>
              </div>
            </div>
          )}

          <Button type="submit" className="bg-button-blue hover:bg-button-blue-hover" disabled={loading}>
            {loading
              ? requested
                ? !verified
                  ? "Verifying..."
                  : "Submitting..."
                : "Requesting..."
              : !requested
              ? "Request OTP"
              : !verified
              ? "Verify OTP"
              : "Submit"}
          </Button>
        </form>

        {!verified && (
          <div>
            <h4 className="mt-6 mb-4 text-center text-gray-600">
              or sign up with
            </h4>
            <SocialButtons appleId="" facebook="" google="" />
          </div>
        )}
      </div>
    </div>
  );
}
