import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { resetPassword, verifyResetToken } from "../../../lib/axios/authInstance";

export default function useResetPassword(){
    const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        await verifyResetToken(token);
      } catch (err) {
        navigate("/404");
      } finally {
        setLoading(false);
      }
    })();
  }, [token, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!password || password.length < 6)
      return setError("Password must be at least 6 characters");
    if (password !== confirmPassword) return setError("Passwords do not match");
    try {
      setLoading(true);
      const res = await resetPassword(token, password);
      setSuccess(res.data.message || "Password reset successful");
      setTimeout(() => navigate("/signin"), 1000);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ?? err?.message ?? "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };
  return{
    loading,error,success,setPassword,password,confirmPassword,setConfirmPassword,submit
  }

}