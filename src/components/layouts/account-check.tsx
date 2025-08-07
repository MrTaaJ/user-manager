import Link from "next/link";

function AccountCheck({
  question,
  link,
  linkText,
}: {
  question: string;
  link: string;
  linkText: string;
}) {
  return (
    <div className="flex gap-2 items-center justify-center text-base font-semibold">
      <p className="text-gray-600">{question}</p>
      <Link href={link} className="text-blue-500 cursor-pointer">
        {linkText}
      </Link>
    </div>
  );
}
export default AccountCheck;
