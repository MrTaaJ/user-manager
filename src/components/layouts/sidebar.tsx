"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Button from "../ui/button";
import Cookies from "js-cookie";
import { ReactElement, useMemo } from "react";
import { useAuth } from "@/contexts/auth-context";
import LogoutIcon from "@/icons/logout-icon";
import DashboardIcon from "@/icons/dashboard-icon";
import Logo from "../logo";
import CancelIcon from "@/icons/cancel-icon";
import ReportIcon from "@/icons/report-icon";
import SettingIcon from "@/icons/setting-icon";
import UserIcon from "@/icons/user-icon";

type NavLink = {
  title: string;
  icon: ReactElement;
  path: string;
  visible: string[];
};

export default function SideBar({ handleClose }: { handleClose?: () => void }) {
  const { isLoggedIn, isLoading } = useAuth();

  const navLinks: NavLink[] = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <DashboardIcon />,
      visible: ["admin", "user"],
    },

    {
      title: "Reports",
      path: "/reports",
      icon: <ReportIcon />,
      visible: ["admin", "user"],
    },

    {
      title: "Users",
      path: "/users",
      icon: <UserIcon />,
      visible: ["admin"],
    },

    {
      title: "Settings",
      path: "/settings",
      icon: <SettingIcon />,
      visible: ["admin", "user"],
    },
  ];

  //   if (isLoading && !isLoggedIn) {
  //     return <div></div>;
  //   }

  return (
    <div className="flex w-full h-full flex-col items-start justify-between py-8 px-4 bg-gray-50 md:bg-none rounded-r-[30px] md:rounded-r-[0px] ">
      <div className="w-full flex-1 flex flex-col items-start gap-8">
        <div className="w-full flex items-center justify-between">
          <Logo link="/dashboard" />

          {handleClose && (
            <button
              onClick={handleClose}
              className="size-6 text-gray-950 hover:text-red-600 flex md:hidden justify-center items-center cursor-pointer"
            >
              <CancelIcon />
            </button>
          )}
        </div>

        <nav className="w-full flex flex-col items-start gap-1 ">
          {navLinks.map((nav, index) => {
            if (nav.visible.includes("admin")) {
              return (
                <NavLink key={index} navLink={nav} handleClose={handleClose} />
              );
            }
          })}
        </nav>
      </div>

      <UserInfoButton />
    </div>
  );
}

function NavLink({
  navLink,
  handleClose,
}: {
  navLink: NavLink;
  handleClose?: () => void;
}) {
  const pathname = usePathname();

  return (
    <Link
      onClick={handleClose}
      href={navLink.path}
      className={`group w-full flex gap-4 items-center rounded-[30px] px-5 py-2 hover:text-red-800 hover:bg-gray-200 cursor-pointer ${
        pathname.includes(navLink.path)
          ? "text-red-800 bg-gray-200"
          : "text-gray-950 bg-transparent"
      }`}
    >
      <div
        className={`size-6 group-hover:text-red-800 ${
          pathname.includes(navLink.path) ? "text-red-800" : "text-gray-950"
        } `}
      >
        {navLink.icon}
      </div>

      <p className="text-lg font-medium">{navLink.title}</p>
    </Link>
  );
}

function UserInfoButton() {
  const router = useRouter();
  const { user, setUser } = useAuth();

  function handleLogout() {
    Cookies.remove("user_manager_token");
    setUser(null);
    router.push(`/`);
  }

  return (
    <div className="w-full pt-5 flex items-center justify-between gap-1 border-t-[1px] border-t-gray-300">
      <div className="flex gap-2 items-center">
        <Image
          alt="Profile Img"
          src={user?.image ? user.image : "/assets/profile.jpg"}
          width={40}
          height={40}
          className="rounded-full"
        />

        <div className="flex flex-col gap-0">
          <p className="w-[143px] font-semibold text-sm text-gray-950 truncate">
            {user?.full_name ?? "Saheed Tajudeen"}
          </p>

          <p className="w-[143px] text-xs text-gray-950 truncate">
            {user?.email ?? "seedof2m@gmail.com"}
          </p>
        </div>
      </div>

      <Button
        onClick={handleLogout}
        variant="text"
        className="w-fit size-6 text-gray-950 hover:text-red-600 hover:!bg-none"
      >
        <LogoutIcon />
      </Button>
    </div>
  );
}
