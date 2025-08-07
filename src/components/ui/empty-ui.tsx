"use client";

import Image from "next/image";

export default function EmptyUI(props: EmptyUIProps) {
  const { title, description, className, ...restProps } = props;
  return (
    <div
      className={`flex flex-col gap-8 items-center justify-center ${className}`}
      {...restProps}
    >
      <Image
        src="/assets/empty-state.png"
        alt="Empty State"
        width={40}
        height={40}
        className="size-10"
      />

      <div className="flex flex-col gap-2.5 items-center">
        <p className="text-base text-shadow-gray-800 font-bold">{title}</p>

        <p className="text-base text-gray-600">{description}</p>
      </div>
    </div>
  );
}

type EmptyUIProps = {
  title: string;
  description: string;
} & React.HTMLAttributes<HTMLDivElement>;
