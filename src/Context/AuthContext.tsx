import { createContext, useState, type ReactNode } from "react";
export type AuthType = {
  token: string | null;
  SetTokenData: (token: string) => void;
  removeToken: () => void | null;
};
export const AuthContext = createContext<AuthType>({
  token: null,
  SetTokenData: () => undefined,
  removeToken: () => undefined,
});

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token"),
  );

  function SetTokenData(token: string) {
    localStorage.setItem("token", token);
    setToken(token);
  }
  function removeToken() {
    localStorage.removeItem("token");
    setToken(null);
  }
  return (
    <AuthContext.Provider value={{ token, SetTokenData, removeToken }}>
      {children}
    </AuthContext.Provider>
  );
}
