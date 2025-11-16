import React from "react";
import { SignIn, SignInButton } from "@clerk/nextjs";
const page = () => {
  return (
    <div className="bg-zinc-600 min-h-screen flex items-center justify-center">
      <SignIn />
    </div>
  );
};

export default page;
