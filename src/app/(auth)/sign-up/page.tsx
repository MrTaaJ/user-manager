"use client";

import SignUpForm from "@/components/forms/sign-up-form";
import AccountCheck from "@/components/layouts/account-check";
import AuthHeaderText from "@/components/layouts/auth-header-text";
import Logo from "@/components/logo";

function SignUp() {
  return (
    <div className="w-full bg-transparent flex flex-col gap-10 border border-gray-300 p-10 rounded-xl">
      <Logo link="/" />

      <AuthHeaderText
        className="mb-4"
        title=" Create an account"
        subtitle="Provide details to create your account"
      />

      <SignUpForm />

      <AccountCheck
        question="Already have an account?"
        link="/"
        linkText="Sign In"
      />
    </div>
  );
}
export default SignUp;
