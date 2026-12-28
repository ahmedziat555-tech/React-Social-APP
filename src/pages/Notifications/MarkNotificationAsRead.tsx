import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { markNotificationAsRead } from "../../Services/Notification.service";
import toast from "react-hot-toast";
import axios from "axios";
import { FaRegHeart } from "react-icons/fa";
import { FaRegComment } from "react-icons/fa";
import { IoShareSocial } from "react-icons/io5";

export default function MarkNotificationAsRead({
  notificationId,
  type,
  isRead,
}: {
  notificationId: string;
  type: string;
  isRead: boolean;
}) {
  const { token } = useContext(AuthContext);
  const query = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["markNotificationAsRead"],
    mutationFn: () => markNotificationAsRead(token!, notificationId),
    onSuccess: (res) => {
      toast.success(res.message);
      query.invalidateQueries({ queryKey: ["notifications"] });
      query.invalidateQueries({ queryKey: ["unreadCount"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data.message);
      }
    },
  });
  return (
    <>
      <div className="flex items-center gap-2">
        {type === "like_post" && <FaRegHeart className="text-pink-500" />}

        {type === "comment_post" && <FaRegComment className="text-pink-500" />}

        {type === "share_post" && <IoShareSocial className="text-pink-500" />}

        {!isRead ? (
          <button
            type="button"
            onClick={() => mutate()}
            disabled={isPending}
            className="bg-white text-blue-500 p-2 rounded-lg disabled:opacity-50"
          >
            {isPending ? "Marking..." : "Mark as Read"}
          </button>
        ) : (
          <span className="text-emerald-500">Read</span>
        )}
      </div>
    </>
  );
}
