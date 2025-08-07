import { NextResponse } from "next/server";
import usersData from "../../../data/users.json";
import {
  TLinksObject,
  TLoginUserData,
  TMetaObject,
  TUsersResponse,
} from "@/types/auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;

  // Extract query parameters
  const search = searchParams.get("search")?.toLowerCase() || "";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const perPage = parseInt(searchParams.get("per_page") || "10", 10);

  // Filter users based on search term
  const filteredUsers = usersData.filter(
    (user: TLoginUserData) =>
      user.full_name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search)
  );

  // Calculate pagination details
  const total = filteredUsers.length;
  const lastPage = Math.ceil(total / perPage);
  const currentPage = Math.min(Math.max(1, page), lastPage);
  const start = (currentPage - 1) * perPage;
  const end = currentPage * perPage;

  // Slice the array to get the data for the current page
  const paginatedUsers = filteredUsers.slice(start, end);
  const from = start + 1;
  const to = Math.min(end, total);

  // Helper function to create a pagination link
  const createLink = (p: number | null, label: string) => {
    if (p === null) {
      return { active: false, label, url: null };
    }
    const params = new URLSearchParams(searchParams);
    params.set("page", p.toString());
    params.set("per_page", perPage.toString());
    if (search) {
      params.set("search", search);
    }
    return {
      active: p === currentPage,
      label,
      url: `${url.origin}${url.pathname}?${params.toString()}`,
    };
  };

  // Construct links for the meta object
  const metaLinks = [];
  if (currentPage > 3) {
    metaLinks.push(createLink(null, "..."));
  }
  for (
    let i = Math.max(1, currentPage - 2);
    i <= Math.min(lastPage, currentPage + 2);
    i++
  ) {
    metaLinks.push(createLink(i, i.toString()));
  }
  if (currentPage < lastPage - 2) {
    metaLinks.push(createLink(null, "..."));
  }

  // Add first and last page links
  metaLinks.unshift(createLink(1, "&laquo; First"));
  metaLinks.push(createLink(lastPage, "Last &raquo;"));

  // Construct the links object
  const links: TLinksObject = {
    first: currentPage > 1 ? createLink(1, "").url : null,
    last: currentPage < lastPage ? createLink(lastPage, "").url : null,
    prev: currentPage > 1 ? createLink(currentPage - 1, "").url : null,
    next: currentPage < lastPage ? createLink(currentPage + 1, "").url : null,
  };

  // Construct the meta object
  const meta: TMetaObject = {
    current_page: currentPage,
    from,
    last_page: lastPage,
    links: metaLinks,
    path: url.pathname,
    per_page: perPage,
    to,
    total,
  };

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const response: TUsersResponse = {
    data: paginatedUsers,
    links,
    meta,
  };

  return NextResponse.json(response);
}
