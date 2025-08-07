"use client";

import SideBar from "@/components/layouts/sidebar";
import { useAuth } from "@/contexts/auth-context";
import { useModalComponentContext } from "@/contexts/modal-component-context";
import { useModalContext } from "@/contexts/modal-context";
import BellIcon from "@/icons/bell-icon";
import HamburgerIcon from "@/icons/hamburger-icon";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const { modalToggle } = useModalContext();
  const { modal } = useModalComponentContext();

  const { isLoggedIn, isLoading, user } = useAuth();

  const [isOpen, setIsOpen] = useState(false);

  function handleShow() {
    setIsOpen((prev) => !prev);
  }

  //   if (!isLoading && !isLoggedIn) {
  //     router.replace("/");
  //   }

  return (
    <>
      <div className="w-[100dvw] h-[100dvh] flex flex-col md:flex-row gap-0 overflow-hidden px-5 md:px-0">
        <header className="w-full flex md:hidden items-center justify-between sticky top-5 z-20 px-5 py-2.5 rounded-[50px] bg-gray-100">
          <div className="flex flex-col gap-0">
            <p className="text-xs text-[#202224] font-semibold">Welcome Back</p>

            <h1 className="text-base text-[#333333] font-semibold">
              {user?.full_name ?? "John Doe"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="group size-6 rounded-full md:flex justify-center items-center cursor-pointer">
              <span className="size-6 text-gray-500 group-hover:text-gray-700">
                <BellIcon />
              </span>
            </button>

            <button
              onClick={() => setIsOpen(true)}
              className="size-10 bg-gray-300 rounded-full flex justify-center items-center cursor-pointer"
            >
              <span className="size-6 text-[#000000]">
                <HamburgerIcon />
              </span>
            </button>
          </div>
        </header>

        <section
          className={`h-[100dvh] fixed md:hidden top-0 left-0 z-50 bg-[#94969C]/40 ${
            isOpen ? "w-[100dvw]" : "w-0"
          }`}
          style={{
            opacity: isOpen ? "50" : "0",
            transition: "all ease 300ms",
          }}
        >
          <div
            className="w-[270px] h-full fixed top-0 left-0 z-20"
            style={{
              transform: `translateX(${isOpen ? "0" : "-100"}%)`,
              transition: "all ease 500ms",
            }}
          >
            <SideBar handleClose={handleShow} />
          </div>
        </section>

        <div className="hidden md:block w-[280px] z-20">
          <SideBar />
        </div>

        {/* Main Content */}
        <main className="flex-1 w-full h-full flex justify-center items-start pt-10 md:py-6">
          {children}
        </main>
      </div>
      {modalToggle && <div className="fixed top-0 right-0 z-50">{modal}</div>}
    </>
  );
}
