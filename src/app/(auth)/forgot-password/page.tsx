"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { emailSchema, TEmailSchema } from "@/lib/validations";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { ClipLoader } from "react-spinners";
import Logo from "@/components/logo";
import AuthHeaderText from "@/components/layouts/auth-header-text";

const ForgotPassword = () => {
  const router = useRouter();

  const isPending = false;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TEmailSchema>({
    resolver: zodResolver(emailSchema),
  });

  function onSubmit(data: TEmailSchema) {
    console.log(data);
    router.replace("/");
  }

  return (
    <div className="w-full bg-transparent flex flex-col gap-10 border border-gray-300 p-10 rounded-xl">
      <Logo link="/" />

      <AuthHeaderText
        title="Reset password"
        subtitle="Enter your email to reset your password."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-8 items-start"
      >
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

          <p className="text-xs text-[#6C6C89]">
            Enter the email with which you&apos;ve registered.
          </p>
        </div>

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
              "Reset Password"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
