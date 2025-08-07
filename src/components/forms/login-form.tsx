"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginSchema, TLoginSchema } from "@/lib/validations";
import Button from "@/components/ui/button";
import OpenEyeIcon from "@/icons/open-eye-icon";
import CloseEyeIcon from "@/icons/close-eye-icon";
import { useLogin } from "@/lib/handlers/auth-handlers";
import Input from "@/components/ui/input";
import { ClipLoader } from "react-spinners";
import { useAuth } from "@/contexts/auth-context";
import { TLoginUserData } from "@/types/auth";

function LoginForm() {
  const [togglePassword, setTogglePassword] = useState(false);

  const router = useRouter();

  const { setUser } = useAuth();

  function redirection(switchCase: string) {
    let holder: string;
    switch (switchCase) {
      case "admin":
        holder = "/admin/dashboard";
        break;

      case "shipper":
        holder = "/dashboard";
        break;

      case "carrier":
        holder = "/transporter/dashboard";
        break;

      default:
        holder = "/dashboard";
    }
    return holder;
  }

  const onSuccess = (user: TLoginUserData) => {
    setUser(user);
    router.replace(redirection(user.role));
  };

  const { mutate: login, isPending } = useLogin(onSuccess);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TLoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  function onSubmit(data: TLoginSchema) {
    console.log(data);
    router.replace("/dashboard");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full flex flex-col gap-8 items-start"
    >
      <div className="w-full flex flex-col gap-4">
        <div className="w-full flex flex-col gap-1">
          <p className="font-medium text-gray-700 text-sm">Email</p>

          <Input
            {...register("email")}
            type="text"
            placeholder="Enter your email address"
            error={errors.email ? true : false}
          />

          {errors.email && (
            <p className="text-xs text-red-600 mt-0.5">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="w-full flex flex-col gap-1">
          <p className="font-medium text-gray-700 text-sm">Password</p>

          <div
            className={`w-full flex justify-between rounded-md px-2.5 py-2 border input-border ${
              errors.password ? "border-red-400" : "border-gray-500"
            }`}
          >
            <input
              {...register("password")}
              type={togglePassword ? "text" : "password"}
              placeholder="Enter your password"
              className="flex-grow bg-transparent text-gray-950 focus:text-gray-950 focus:outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              className="w-fit text-gray-500 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setTogglePassword((prev) => !prev);
              }}
            >
              {togglePassword ? <OpenEyeIcon /> : <CloseEyeIcon />}
            </button>
          </div>

          {errors.password && (
            <p className="text-xs text-red-600 mt-0.5">
              {errors.password.message}
            </p>
          )}
        </div>
      </div>

      <Link
        href="/forgot-password"
        className="text-sm text-blue-400 font-medium underline"
      >
        Forgot Password
      </Link>

      <div className="w-full flex justify-center items-center">
        <Button
          disabled={isSubmitting || isPending}
          type="submit"
          className="w-full text-center p-2.5 font-medium text-sm text-white rounded-3xl cursor-pointer"
        >
          {isSubmitting || isPending ? (
            <ClipLoader
              color="#121217"
              loading={isSubmitting || isPending}
              size={20}
            />
          ) : (
            "Log in"
          )}
        </Button>
      </div>
    </form>
  );
}
export default LoginForm;
