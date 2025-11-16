import React from "react";
import { SignIn, SignInButton, SignUp, SignUpButton } from "@clerk/nextjs";
const SignUpPage = () => {
  return (
    <div className="bg-zinc-600 min-h-screen flex items-center justify-center">
      <SignUp />
    </div>
  );
};

export default SignUpPage;
