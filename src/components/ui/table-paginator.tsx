"use client";

import { useAuth } from "@/contexts/auth-context";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import ArrowDownIcon from "@/icons/arrow-down-icon";
import StringSelectDropdown from "@/components/drop-downs/string-select";
import { TLinksObject, TMetaObject } from "@/types/auth";

const TablePaginator = ({
  meta,
  links,
}: {
  meta: TMetaObject | undefined;
  links: TLinksObject | undefined;
}) => {
  const { isLoggedIn, isLoading } = useAuth();

  const router = useRouter();

  const searchParams = useSearchParams();
  const per_page = (searchParams.get("per_page") as string) || "10";
  const page = (searchParams.get("page") as string) || "1";

  const [goto, setGoto] = useState<Array<number> | null>([]);

  const getPageRange = useCallback(() => {
    if (!meta) return null;

    const start = Math.max(0, Number(page) - Math.floor(Number(per_page) / 2));
    const end = Math.min(meta.last_page, start + Number(per_page));
    const pageNumbers = Array.from(
      { length: end - start },
      (_, i) => i + start
    );

    return pageNumbers;
  }, [page, meta, per_page]);

  function handlePageChange(page: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page);

    router.push(`?${params.toString()}`);
  }

  function handlePerPageChange(per_page: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("per_page", per_page);
    params.set("page", "1");

    router.push(`?${params.toString()}`);
  }

  useEffect(() => {
    setGoto(getPageRange());
  }, [page, meta, getPageRange]);

  if (isLoading && !isLoggedIn) {
    return <div></div>;
  }

  return (
    <div className="w-full flex flex-col lg:flex-row gap-4 justify-between lg:items-center px-6 py-4">
      <div className="w-full flex items-center gap-2">
        <p className="text-sm text-[#6C6C89]">Items per page</p>
        <StringSelectDropdown
          setDropValue={handlePerPageChange}
          dropData={["10", "20", "30", "40", "50"]}
          initialValue={per_page}
          maxWidth={96}
        />
      </div>
      {meta && links && goto && (
        <div className="w-fit flex gap-0 items-center rounded-lg border-[1px] border-gray-200">
          <button
            className="group border-r-[1px] border-r-gray-200 size-10 bg-transparent text-gray-400 cursor-pointer flex justify-center items-center hover:bg-gray-200 hover:text-gray-950 disabled:opacity-70 disabled:hover:bg-transparent disabled:hover:text-gray-400"
            onClick={() => {
              handlePageChange(`${Number(page) - 1}`);
            }}
            disabled={links.prev ? false : true}
          >
            <div className="rotate-90">
              <ArrowDownIcon />
            </div>
          </button>

          <div className="flex items-center gap-0">
            {goto && goto.slice(1)[0] > 1 && (
              <p className="text-[13px] font-semibold leading-[16px]">...</p>
            )}
            {goto.map((data, index) => (
              <button
                key={index}
                className={`border-r-[1px] border-r-gray-200 size-10 flex justify-center items-center cursor-pointer hover:bg-gray-200 hover:text-gray-950 ${
                  Number(page) === data + 1
                    ? "text-gray-950 bg-gray-200 "
                    : "text-gray-400 bg-transparent"
                }`}
                onClick={() => handlePageChange(`${data + 1}`)}
              >
                <p className="text-sm font-medium">{data + 1}</p>
              </button>
            ))}

            {goto && goto.slice(-1)[0] < meta.last_page - 1 && (
              <p className="text-[13px] font-semibold leading-[16px]">...</p>
            )}
          </div>

          <button
            className="group border-r-[0px] border-r-gray-200 size-10 bg-transparent text-gray-400 cursor-pointer flex justify-center items-center hover:bg-gray-200 hover:text-gray-950 disabled:opacity-70 disabled:hover:bg-transparent disabled:hover:text-gray-400"
            onClick={() => {
              handlePageChange(`${Number(page) + 1}`);
            }}
            disabled={links.next ? false : true}
          >
            <div className="-rotate-90">
              <ArrowDownIcon />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default TablePaginator;
