import { useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { useQueryClient } from "@tanstack/react-query";

export default function UselogOut() {
  const nav = useNavigate();
  const { removeToken, SetTokenData } = useContext(AuthContext);
  const query = useQueryClient();
  function logout() {
    removeToken();
    SetTokenData("");
    nav("/auth/login");
    query.removeQueries({ queryKey: ["userData"] });
  }
  return logout;
}
