"use client";

export default function Button(props: ButtonProps) {
  const {
    variant = "contained",
    color = "primary",
    className,
    ...restProps
  } = props;

  if (variant === "outlined") {
    return (
      <button
        className={`bg-transparent disabled:border-[1px] disabled:bg-transparent transition-all ease-in-out cursor-pointer ${
          color === "error"
            ? "outlined-error-button text-red-950 border-[1px] border-red-600 hover:bg-red-400 disabled:border-red-300 disabled:text-red-300"
            : "outlined-button text-gray-950 border-[1px] border-gray-600 hover:bg-gray-400 disabled:border-gray-300 disabled:text-gray-300"
        } ${className}`}
        {...restProps}
      />
    );
  }

  if (variant === "text") {
    return (
      <button
        className={`border-none bg-transparent cursor-pointer ${
          color === "error"
            ? "text-error-button text-red-950 hover:bg-red-300 disabled:text-red-400"
            : "text-button text-gray-950 hover:bg-gray-300 disabled:text-gray-400"
        } ${className}`}
        {...restProps}
      />
    );
  }

  return (
    <button
      className={`text-white transition-all ease-in-out cursor-pointer ${
        color === "error"
          ? "contained-error-button bg-red-950 disabled:bg-red-400 hover:bg-red-600 active:bg-red-950"
          : "contained-button bg-gray-950 disabled:bg-gray-400 hover:bg-gray-600 active:bg-gray-950"
      } ${className}`}
      {...restProps}
    />
  );
}
