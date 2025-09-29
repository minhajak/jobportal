import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { Button } from "../components";

const Demo = () => {
  const login = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      console.log("Authorization Code received:", codeResponse.code);
      try {
        const res = await axios.get(
          `http://localhost:3000/api/auth/google?code=${codeResponse.code}`,
          { withCredentials: true }
        );

        const data = res.data; //
        console.log("Backend response:", data);
      } catch (error) {
        console.error("Failed to send authorization code to backend:", error);
      }
    },
    onError: () => {
      console.error("Google login failed.");
    },
    flow: "auth-code",
  });

  return <Button onClick={() => login()}>Sign in with Google</Button>;
};

export default Demo;
