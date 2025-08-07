export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "USER MANAGER";
export const APP_DESCRIPTION =
  process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
  "An Identity and Access Management Company";
export const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";

export const AUTH_PATHS = [
  "/",
  "/login",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/verify-code",
  "/admin",
];
