function AuthHeaderText(props: AuthHeaderProps) {
  const { title, subtitle, className, ...restProps } = props;
  return (
    <div className={`flex flex-col gap-2 ${className}`} {...restProps}>
      <h1 className="text-xl text-gray-950 font-bold">{title}</h1>

      <p className="text-base font-medium text-gray-700">{subtitle}</p>
    </div>
  );
}

export default AuthHeaderText;
