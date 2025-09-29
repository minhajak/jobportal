import { useNavigate, type NavigateFunction } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../hooks/redux";
import { useEffect, useState } from "react";
import { signout } from "../../../lib/axios/authInstance";
import { logout } from "../../../store/slices/authSlice";

export default function useSignout() {
  const navigate:NavigateFunction = useNavigate();
  const dispatch = useAppDispatch();
  const [isSignout,setIsSignout] = useState<boolean>(false)
  const token: string | undefined =
    useAppSelector((state) => state.auth.token) ?? undefined;
  useEffect(() => {
    (async () => {
      try {
        await signout(token);
        setIsSignout(true);
      } catch (err) {
        console.error("Error during logout", err);
      } finally {
        dispatch(logout());
        navigate("/signin");
      }
    })();
  }, [navigate]);
  return {isSignout}

}
