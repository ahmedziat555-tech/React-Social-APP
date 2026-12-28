import axios from "axios";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router";
import type { FormValues } from "../types/auth.type";

export function useAuth(
  fnName: Function,
  path: string,
  isLogin: boolean = false,
) {
  const { SetTokenData } = useContext(AuthContext);
  const nav = useNavigate();
  const [loading, setloading] = useState(false);
  // data => login or register
  async function submitForm(
    data: Pick<FormValues, "email" | "password"> | FormValues,
  ) {
    setloading(true);
    try {
      const response = await fnName(data);
      console.log(response);
      if (isLogin) {
        // save token in the userToken Context
        SetTokenData(response.data.token);
        //   save token in the localstorage
        localStorage.setItem("token", response.data.token);
      }
      //   display success Message
      toast.success(response.message, { duration: 2000 });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Something went wrong");
        setTimeout(() => {
          nav(path);
        }, 2000);
      }
    } finally {
      setloading(false);
    }
  }
  return { submitForm };
}
