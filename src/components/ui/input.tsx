export default function Input(props: InputProps) {
  const { error = false, className, ...restProps } = props;

  return (
    <input
      className={`bg-transparent rounded-md px-2.5 py-2 font-normal text-sm text-gray-950 border focus:text-gray-950 focus:outline-none placeholder:text-gray-400 disabled:bg-gray-300 disabled:shadow-none input-border ${
        error ? "border-red-400" : "border-gray-500"
      } ${className}`}
      {...restProps}
    />
  );
}
