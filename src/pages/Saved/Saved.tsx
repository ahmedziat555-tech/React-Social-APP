import { useQuery } from "@tanstack/react-query";
import { getBookmarks } from "../../Services/UserInfo.service";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import SkeltonUser from "./SkeltonUser";
import PostCard from "../Posts/PostCard";
import type { Post } from "../../PostType/Post.Type";

export default function Saved() {
  const { token } = useContext(AuthContext);
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["saved post"],
    queryFn: () => getBookmarks(token!),
    enabled: !!token,
  });
  const bookMarks = data?.data?.bookmarks ?? [];
  return (
    <>
      {isError &&
        axios.isAxiosError(error) &&
        toast.error(error.response?.data.message)}
      {isLoading &&
        [0, 1, 2, 3, 4, 5].map((_, i) => {
          return <SkeltonUser key={i} />;
        })}
      {bookMarks.map((savePost: Post) => {
        return (
          <PostCard post={savePost} viewDetailsFlag={true} key={savePost._id} />
        );
      })}
    </>
  );
}
