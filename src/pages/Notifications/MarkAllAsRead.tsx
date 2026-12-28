import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markAllAsRead } from "../../Services/Notification.service";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import { LuCheckCheck } from "react-icons/lu";

export default function MarkAllAsRead({
  unreadCount,
}: {
  unreadCount: number;
}) {
  const { token } = useContext(AuthContext);
  const query = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["markAllAsRead"],
    mutationFn: () => markAllAsRead(token!),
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
      <button
        onClick={() => mutate()}
        type="button"
        disabled={unreadCount === 0}
        className="flex items-center gap-2 shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 h-11 font-semibold text-slate-500 hover:bg-slate-100 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        <LuCheckCheck size={20} />
        <span className="hidden sm:inline">
          {isPending ? "Marking..." : "Mark all as read"}{" "}
        </span>
      </button>
    </>
  );
}
