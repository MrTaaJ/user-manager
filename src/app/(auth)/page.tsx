"use client";

import LoginForm from "@/components/forms/login-form";
import AccountCheck from "@/components/layouts/account-check";
import AuthHeaderText from "@/components/layouts/auth-header-text";
import Logo from "@/components/logo";

function Login() {
  return (
    <div className="w-full bg-transparent flex flex-col gap-10 border border-gray-300 p-10 rounded-xl">
      <Logo link="/" />

      <AuthHeaderText
        className="mb-4"
        title="Sign in"
        subtitle="Welcome back! Please enter your details"
      />

      <LoginForm />

      <AccountCheck
        question="Don’t have an account?"
        link="/sign-up"
        linkText="Sign Up"
      />
    </div>
  );
}
export default Login;
