import Button from "@/components/ui/button";
import { useModalComponentContext } from "@/contexts/modal-component-context";
import { useModalContext } from "@/contexts/modal-context";
import CancelIcon from "@/icons/cancel-icon";
import { getUserData } from "@/lib/handlers/auth-handlers";
import { useQuery } from "@tanstack/react-query";
import Skeleton from "../ui/skeleton";
import Image from "next/image";

type props = {
  uuid: string;
};

export default function DisplayUserModal({ uuid }: props) {
  const { setModalToggle } = useModalContext();

  const { data, isLoading } = useQuery({
    queryKey: [`user-${uuid}`],
    queryFn: () => getUserData((uuid as string) ?? ""),
  });

  function handleExit() {
    setModalToggle((prev) => !prev);
  }

  return (
    <div className="relative backdrop-blur-[1] h-screen w-screen bg-[#222222]/70 flex justify-end items-start">
      <div className="display-user-modal w-[300px] h-screen overflow-y-auto p-4 absolute top-0 right-0 flex flex-col gap-3 items-start bg-gray-200">
        <div className="w-full flex gap-2 items-start justify-end">
          <button
            onClick={handleExit}
            className="size-6 flex justify-center items-center text-gray-400 hover:text-red-600 cursor-pointer"
          >
            <CancelIcon />
          </button>
        </div>

        {isLoading ? (
          <Skeleton className="h-20 w-20 rounded-full" />
        ) : (
          <Image
            alt="Profile Img"
            src={data?.image ? data.image : "/assets/profile.jpg"}
            width={80}
            height={80}
            className="rounded-full"
          />
        )}

        <div className="flex flex-col gap-2">
          {isLoading ? (
            <Skeleton className="h-5 w-[200px] rounded-md" />
          ) : (
            <p className="text-sm text-gray-800">
              <span className="font-semibold">Full Name: </span>
              {data?.full_name}
            </p>
          )}

          {isLoading ? (
            <Skeleton className="h-5 w-[200px] rounded-md" />
          ) : (
            <p className="text-sm text-gray-800">
              <span className="font-semibold">Email: </span>
              {data?.email}
            </p>
          )}

          {isLoading ? (
            <Skeleton className="h-5 w-[200px] rounded-md" />
          ) : (
            <p className="text-sm text-gray-800">
              <span className="font-semibold">Phone: </span>
              {data?.phone_number}
            </p>
          )}

          {isLoading ? (
            <Skeleton className="h-5 w-[200px] rounded-md" />
          ) : (
            <p className="text-sm text-gray-800">
              <span className="font-semibold">Role: </span>
              {data?.role}
            </p>
          )}
        </div>

        <Button
          disabled={isLoading}
          type="button"
          className="w-full rounded-3xl text-sm py-2"
        >
          Reset Password
        </Button>
      </div>
    </div>
  );
}
