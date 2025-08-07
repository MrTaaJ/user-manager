import { TLoginResponse, TLoginUserData, TUsersResponse } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { TLoginSchema } from "../validations";
import axiosClient from "../axios-client";

export function useLogin(cb: (user: TLoginUserData) => void) {
  return useMutation({
    mutationFn: function (payload: TLoginSchema) {
      return axiosClient.post<TLoginResponse>(`/auth/login`, payload);
    },
    onSuccess: function (response) {
      const token = response.data.token;
      const userData = response.data.user;

      Cookies.set("user_manager_token", token);

      cb(userData);
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: function (error: any) {
      console.error(error);
      toast.error(error.response.data.message);
    },
  });
}

export const getUsers = async ({
  per_page,
  page,
  search,
}: {
  per_page: string;
  page: string;
  search?: string;
}): Promise<TUsersResponse | null> => {
  try {
    const params = new URLSearchParams({
      per_page,
      page,
      ...(search && { search }),
    });

    const response = await axiosClient.get(`/users?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch shipments", error);
    toast.error("Failed to fetch users");
    return null;
  }
};

export const getUserData = async (
  uuid: string
): Promise<TLoginUserData | null> => {
  try {
    const response = await axiosClient.get(`/users/${uuid}`);
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Failed to fetch shipment:", error);
    toast.error(error.response.data.message);
    return null;
  }
};

export const getUser = async (): Promise<TLoginUserData | null> => {
  try {
    const response = await axiosClient.get("/auth/me");
    // console.log(response.data, "This is response");
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return null;
  }
};
