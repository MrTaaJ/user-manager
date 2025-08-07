import { NextResponse } from "next/server";
import usersData from "../../../../data/users.json";
import { TLoginUserData } from "@/types/auth";


/**
 * Handles GET requests to fetch a single user by their UUID.
 * @param request The incoming request object.
 * @param context The context object containing route parameters.
 * @returns A NextResponse containing the user data or an error message.
 */
export async function GET(
  request: Request,
  context: { params: { uuid: string } }
) {
  try {
    const { uuid } = context.params;

    await new Promise(resolve => setTimeout(resolve, 2000));

    const user = usersData.find((user: TLoginUserData) => user.uuid === uuid);

    if (user) {
      return NextResponse.json(user);
    }

    return NextResponse.json({ error: "User not found" }, { status: 404 });
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
