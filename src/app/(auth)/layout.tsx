"use client";

import { useAuth } from "@/contexts/auth-context";
import { AUTH_PATHS } from "@/lib/constants";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const { isLoggedIn, isLoading, user } = useAuth();
  const router = useRouter();

  function redirection(switchCase: string) {
    let holder: string;
    switch (switchCase) {
      case "admin":
        holder = "/admin/dashboard";
        break;

      case "user":
        holder = "/dashboard";
        break;

      default:
        holder = "/dashboard";
    }
    return holder;
  }

  useEffect(() => {
    const isOnAuthPage = AUTH_PATHS.some((path) => pathname.includes(path));

    if (!isLoading && isLoggedIn && user && isOnAuthPage) {
      router.replace(redirection(user?.role ?? ""));
    }
  }, [isLoggedIn, isLoading, router, pathname, user]);

  return (
    <main className="w-[100dvw] h-[100dvh] flex justify-center items-center overflow-hidden">
      <section className="w-full max-w-md h-full flex justify-center items-center px-5 py-10 md:py-18 bg-[#FFFFFF]">
        {children}
      </section>
    </main>
  );
}
