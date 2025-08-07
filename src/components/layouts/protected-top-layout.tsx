"use client";

import BellIcon from "@/icons/bell-icon";

export default function ProtectedTopLayout({
  children,
  title,
  subtitle,
}: Readonly<{
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}>) {
  return (
    <section className="w-full h-full flex flex-col gap-15 relative">
      <div className="w-full flex items-center justify-between sticky top-0 z-20 md:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-gray-500">
            {title ?? ""}
          </h1>
          <p className="text-base text-gray-950">{subtitle ?? ""}</p>
        </div>

        <button className="size-[50px] bg-blue-500 rounded-full flex justify-center items-center cursor-pointer">
          <span className="size-6 text-gray-400">
            <BellIcon />
          </span>
        </button>
      </div>

      <div className="w-full h-full md:px-6 overflow-y-auto">{children}</div>
    </section>
  );
}
