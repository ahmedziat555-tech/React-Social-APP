import { createContext, useContext, type ReactNode } from "react";
import type { UserDataType } from "../types/auth.type";
import { AuthContext } from "./AuthContext";
import { getUserProfile } from "../Services/Auth.service";
import { useQuery } from "@tanstack/react-query";
type userDataContextType = {
  userData: UserDataType | null;
};
export const userDataContext = createContext<userDataContextType>({
  userData: null,
});

export function UserDataProvider({ children }: { children: ReactNode }) {
  const { token } = useContext(AuthContext);

  const { data: userData } = useQuery({
    queryKey: ["userData"],
    queryFn: () => getUserProfile(token!),
    enabled: !!token,
    select: (data) => data?.data?.user,
  });
  return (
    <userDataContext.Provider value={{ userData }}>
      {children}
    </userDataContext.Provider>
  );
}
