import { useQuery } from "@tanstack/react-query";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { getCommentReplies } from "../../Services/Comment.service";
import axios from "axios";
import toast from "react-hot-toast";

export default function CommentReplies({
  postId,
  commentId,
}: {
  postId: string;
  commentId: string;
}) {
  const { token } = useContext(AuthContext);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["commentReplies", postId, commentId],
    queryFn: () => getCommentReplies(token!, postId, commentId),
    enabled: !!token && !!postId && !!commentId,
  });

  useEffect(() => {
    if (isError && axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load replies");
    }
  }, [isError, error]);

  // Adjust this path according to your actual API response.
  const replies = data?.data?.replies ?? [];

  return (
    <div className="mt-3 space-y-3">
      {/* Loading */}
      {isLoading && (
        <p className="rounded-xl bg-green-100 p-2 text-center text-green-600">
          Loading replies...
        </p>
      )}

      {/* Error */}
      {isError && (
        <p className="rounded-xl bg-red-100 p-2 text-center text-red-600">
          Unable to load replies.
        </p>
      )}

      {/* Empty State */}
      {!isLoading && !isError && replies.length === 0 && (
        <p className="py-2 text-center text-sm text-slate-400">
          No replies yet.
        </p>
      )}

      {/* Display Replies */}
      {replies.map((reply: any) => (
        <div key={reply._id} className="flex items-start gap-2">
          <img
            src={reply.commentCreator?.photo}
            alt={reply.commentCreator?.name || "User"}
            className="h-8 w-8 rounded-full object-cover"
          />

          <div className="rounded-2xl bg-[#f0f2f5] px-3 py-2">
            <p className="text-xs font-bold text-slate-900">
              {reply.commentCreator?.name}
            </p>

            <p className="text-sm text-slate-800">{reply.content}</p>

            {reply.image && (
              <img
                src={reply.image}
                alt="Reply"
                className="mt-2 max-h-60 rounded-xl object-cover"
              />
            )}
          </div>
        </div>
        // <ReplyCard key={reply._id} postId={postId} comment={reply._id} />
      ))}
    </div>
  );
}
