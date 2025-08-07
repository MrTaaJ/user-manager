"use client";

import ProtectedTopLayout from "@/components/layouts/protected-top-layout";
import UsersTable from "@/components/tables/users-table";
import Button from "@/components/ui/button";
import EmptyUI from "@/components/ui/empty-ui";
import Input from "@/components/ui/input";
import TablePaginator from "@/components/ui/table-paginator";
import { useAuth } from "@/contexts/auth-context";
import { getUsers } from "@/lib/handlers/auth-handlers";
import { useQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useState } from "react";
import { ClipLoader } from "react-spinners";

function SettingsPageComponent() {
  const { isLoggedIn, isLoading } = useAuth();

  const router = useRouter();
  const searchParams = useSearchParams();
  const per_page = (searchParams.get("per_page") as string) || "10";
  const page = (searchParams.get("page") as string) || "1";
  const search = (searchParams.get("search") as string) || "";

  const { data, isLoading: gettingUsers } = useQuery({
    queryKey: [
      "users-data",
      "per_page",
      per_page,
      "page",
      page,
      "search",
      search,
    ],
    queryFn: () => getUsers({ per_page, page, search }),
  });

  const [searchInput, setSearchInput] = useState("");

  const handleSearch = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("search", searchInput);
    params.set("page", "1");

    router.push(`?${params.toString()}`);
  }, [searchParams, searchInput, router]);

  function handleClearSearch() {
    setSearchInput("");
    const params = new URLSearchParams(searchParams.toString());

    params.delete("search");
    params.set("page", "1");

    router.push(`?${params.toString()}`);
  }

  //   If no user or it is fetching the user, this returns empty so to avoid leakage of information
  // It is commented out because we may not an active user for this test

  //   if (isLoading && !isLoggedIn) {
  //     return <div></div>;
  //   }
  return (
    <ProtectedTopLayout
      title="Users"
      subtitle="Manage all users on the platform."
    >
      <section className="w-full bg-transparent flex flex-col gap-6">
        <div className="w-full p-5 rounded-lg bg-[#FAF7F8] flex flex-col md:flex-row md:items-center gap-5">
          <Input
            type="text"
            placeholder="Enter name or email"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value.trim())}
            className="flex-1"
          />

          <Button
            onClick={handleSearch}
            className="ml-1 py-2 px-4 flex items-center gap-0 rounded-xl"
          >
            <p className="px-2 text-base font-medium text-white">Search</p>
          </Button>

          {search && (
            <Button
              onClick={handleClearSearch}
              className="ml-1 py-2 px-4 flex items-center gap-0 rounded-xl"
            >
              <p className="px-2 text-base font-medium text-[#FFFFFF] whitespace-nowrap">
                Clear Search
              </p>
            </Button>
          )}
        </div>
        {gettingUsers ? (
          <div className="w-full h-[400px] flex items-center justify-center border-[1px] border-gray-200 rounded-lg">
            <ClipLoader color="#1212d5" loading={gettingUsers} size={50} />
          </div>
        ) : data && data?.data?.length > 0 ? (
          <div className="w-full flex flex-col gap-0 border-[1px] border-gray-200 rounded-lg">
            <UsersTable tableData={data?.data ?? []} />

            <TablePaginator meta={data?.meta} links={data?.links} />
          </div>
        ) : (
          <EmptyUI
            className="w-full h-full py-[100px]"
            title="All Users"
            description="No user found in the data base."
          />
        )}
      </section>
    </ProtectedTopLayout>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<div>...loading</div>}>
      <SettingsPageComponent />
    </Suspense>
  );
}
