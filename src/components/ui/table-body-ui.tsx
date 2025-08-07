import moment from "moment";

export function TableHeader({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) {
  return (
    <p
      className={`text-xs text-left text-gray-500 font-medium py-3 ${className}`}
    >
      {title}
    </p>
  );
}

export function TableRow({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) {
  return (
    <p className={`text-sm py-[26px] text-gray-950 ${className}`}>{title}</p>
  );
}

export function DateRow({
  date,
  className = "",
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  date: any;
  className?: string;
}) {
  return (
    <p className={`text-sm text-left  py-[18px] text-gray-950 ${className}`}>
      {moment(date).format("MMM D, YYYY").toLocaleLowerCase() !== "invalid date"
        ? moment(date).format("MMM D, YYYY")
        : "—"}
    </p>
  );
}
