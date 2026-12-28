import axios from "axios";
import type { FormValues } from "../types/auth.type";

export async function signUp(dataForm: FormValues) {
  const { data } = await axios.post(
    `https://route-posts.routemisr.com/users/signup`,
    dataForm,
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return data;
}
export async function logIn(dataForm: Pick<FormValues, "email" | "password">) {
  const { data } = await axios.post(
    `https://route-posts.routemisr.com/users/signin`,
    dataForm,
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return data;
}

export async function getUserProfile(token: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/profile-data`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function getUserPosts(token: string, userId: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/${userId}/posts`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
