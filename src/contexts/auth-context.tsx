"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/lib/handlers/auth-handlers";
import { TLoginUserData } from "@/types/auth";

type AuthContextType = {
  user: TLoginUserData | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  refetchUser: () => void;
  setUser: Dispatch<SetStateAction<TLoginUserData | null>>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider ({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<TLoginUserData | null>(null);

  const {
    data,
    isLoading,
    refetch: refetchUser,
  } = useQuery({
    queryKey: ["userData"],
    queryFn: getUser,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (data) {
      setUser(data);
    } else {
      setUser(null);
    }
  }, [data]);

  const value = useMemo(
    () => ({ user, isLoggedIn: !!user, isLoading, refetchUser, setUser }),
    [user, isLoading, refetchUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth () {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
