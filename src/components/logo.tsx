"use client";

import Image from "next/image";
import Link from "next/link";

export default function Logo({ link }: { link: string }) {
  return (
    <Link
      href={link}
      className="w-[104px] h-[42px] flex items-center justify-center"
    >
      <Image src={`/assets/logo.png`} alt="App Logo" width={200} height={60} />
    </Link>
  );
}
