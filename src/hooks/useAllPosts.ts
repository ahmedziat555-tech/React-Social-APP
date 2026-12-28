import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { userDataContext } from "../Context/UserDataContext";
import { useQuery } from "@tanstack/react-query";
export function useAllPosts(
  key: string,
  fnName: Function,
  isAllPosts: boolean = false,
) {
  const { token } = useContext(AuthContext);
  const { userData } = useContext(userDataContext);

  const { data, isError, error, isLoading } = useQuery({
    queryKey: [key, isAllPosts || userData?._id],
    queryFn: () => {
      if (isAllPosts) {
        return fnName(token!);
      }
      return fnName(token!, userData!._id);
    },
    enabled: isAllPosts ? !!token : !!token && !!userData?._id,
    select: (data) => {
      if (isAllPosts) {
        return data;
      }
      return data?.data;
    },
  });

  return { data, isError, error, isLoading };
}
