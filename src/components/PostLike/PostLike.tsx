import { FaRegHeart } from "react-icons/fa";
import type { Like } from "../../PostType/Like";
export default function PostLike({ likePost }: { likePost: Like }) {
  return (
    <div className="flex items-center gap-3 p-3">
      <img
        src={likePost.photo}
        alt={likePost.name}
        className="w-10 h-10 rounded-full object-cover"
      />

      <div className="flex-1">
        <p className="font-semibold text-slate-800">
          {likePost.name} liked your post.
        </p>

        <p className="text-sm text-slate-500">@{likePost.username}</p>
      </div>

      <FaRegHeart className="text-pink-500" />
    </div>
  );
}
