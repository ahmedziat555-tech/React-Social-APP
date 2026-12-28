import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likePost } from "../../Services/Post.service";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { LuThumbsUp } from "react-icons/lu";

export default function LikePost({ postId }: { postId: string }) {
  const [liked, setLiked] = useState(false);

  const { token } = useContext(AuthContext);
  const query = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: () => likePost(token!, postId),

    onSuccess: (response) => {
      console.log("Like response:", response);
      console.log("Liked value:", response.data?.data?.liked);

      toast.success(response.message);
      setLiked(response.data.data.liked);

      query.invalidateQueries({ queryKey: ["posts"] });
      query.invalidateQueries({ queryKey: ["postLikes", postId] });
    },

    onError: (err) => {
      console.log("Like error:", err);

      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data.message);
      }
    },
  });
  return (
    <>
      <span className="flex items-center gap-2" onClick={() => mutate()}>
        <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center">
          <LuThumbsUp size={14} />
        </span>
        Likes
      </span>
    </>
  );
}
