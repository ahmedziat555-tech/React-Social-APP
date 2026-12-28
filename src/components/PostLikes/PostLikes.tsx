import { useQuery } from "@tanstack/react-query";
import { getPostLikes } from "../../Services/Post.service";
import axios from "axios";
import toast from "react-hot-toast";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import PostLike from "../PostLike/PostLike";
import type { Like } from "../../PostType/Like";

export default function PostLikes({ postId }: { postId: string }) {
  const { token } = useContext(AuthContext);

  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["postLikes", postId],
    queryFn: () => getPostLikes(token!, postId),
    enabled: !!token && !!postId,
  });

  if (isLoading) return <p>Loading likes...</p>;

  if (isError) {
    {
      axios.isAxiosError(error) ? (
        toast.error(error.response?.data.message)
      ) : (
        <p>Something went wrong</p>
      );
    }
  }

  const likes = data?.data?.likes ?? [];

  return (
    <div>
      {likes.length === 0 ? (
        <p>No likes yet.</p>
      ) : (
        likes.map((like: Like) => <PostLike key={like._id} likePost={like} />)
      )}
    </div>
  );
}
