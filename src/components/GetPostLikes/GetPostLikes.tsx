import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { getPostLikes } from "../../Services/Post.service";
import axios from "axios";
import toast from "react-hot-toast";
import PostLike from "../PostLike/PostLike";
import type { Like } from "../../PostType/Like";
import { FaRegHeart } from "react-icons/fa";

export default function GetPostLikes({ postId }: { postId: string }) {
  const { token } = useContext(AuthContext);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getPostLikes", postId],
    queryFn: () => getPostLikes(token!, postId),
    enabled: !!token && !!postId,
  });
  const likes: Like[] = data?.data?.likes ?? [];

  if (likes.length === 0) {
    return (
      <p className="text-center text-gray-500 py-5">
        <span className="translate-16">
          <FaRegHeart className="translate-x-32 text-pink-500 text-center" />
        </span>
        <span>No likes yet. </span>
        <p>Be the first to like this post!</p>
      </p>
    );
  }

  return (
    <>
      {isError &&
        axios.isAxiosError(error) &&
        toast.error(error.response?.data.message)}
      {isLoading && (
        <p className="bg-emerald-300 p-2 rounded-2xl text-white text-2xl">
          Loading.....
        </p>
      )}
      <div>
        {likes.map((like) => (
          <PostLike key={like._id} likePost={like} />
        ))}
      </div>
    </>
  );
}
