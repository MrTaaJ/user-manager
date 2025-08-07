"use client";

export default function Skeleton(props: ContainerProps) {
  const { className, ...restProps } = props;
  return <div className={`skeleton ${className}`} {...restProps} />;
}
