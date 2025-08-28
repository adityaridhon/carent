import LoginButton from "@/component/login-button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Carent",
  description: "Login to your account",
};

const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white w-96 mx-auto rounded-lg shadow-sm p-8">
        <h1 className="text-4xl font-bold mb-2">Login</h1>
        <p className="font-medium mb-5 text-gray-500">Login to your account</p>
        <LoginButton />
      </div>
    </div>
  );
};

export default LoginPage;
