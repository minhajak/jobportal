import React from "react";
import useSignout from "../hooks/useSignout";

const SignoutForm: React.FC = () => {
  const { isSignout } = useSignout();
  return isSignout ? <p>Signing you out...</p> : <p>Error signing out</p>;
};
export default SignoutForm;
