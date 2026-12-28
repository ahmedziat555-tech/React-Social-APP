import { useMutation } from "@tanstack/react-query";
import { LuShare2 } from "react-icons/lu";
import { sharePost } from "../../Services/Post.service";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";

export default function SharePost({ postId }: { postId: string }) {
  const { token } = useContext(AuthContext);
  const [body, setBody] = useState("Sharing this great post @mentor_user");

  const { mutate, isPending } = useMutation({
    mutationKey: ["sharePost", postId],
    mutationFn: () => sharePost(token!, postId, body),

    onSuccess: (res) => {
      toast.success(res.message);
    },

    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data.message);
      }
    },
  });

  return (
    <button
      type="button"
      disabled={isPending || !token}
      onClick={() => mutate()}
      className="flex items-center justify-center gap-2 h-11 rounded-xl text-slate-700 hover:bg-slate-50 disabled:opacity-50"
    >
      <LuShare2 size={20} />
      {isPending ? "Sharing..." : "Share"}
    </button>
  );
}
