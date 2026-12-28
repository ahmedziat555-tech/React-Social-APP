import type { BaseComment } from "../../PostType/Comment";
import CommentReplies from "../CommentReplies/CommentReplies";

// export default function ReplyCard({
//   postId,
//   comment,
// }: {
//   postId: string;
//   comment: Comment;
// }) {
//   return (
//     <>
//       <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
//         <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
//           <div className="flex items-center gap-2">
//             <p className="text-sm font-extrabold  tracking-wide text-slate-700">
//               Comments
//             </p>
//             <span className="rounded-full bg-[#e7f3ff] px-2 py-0.5 text-[11px] font-bold text-[#1877f2]">
//               {comment.repliesCount}
//             </span>
//           </div>
//           <select className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:bg-white focus:ring-2">
//             <option value="relevant">Most relevant</option>
//             <option value="newest">Newest</option>
//           </select>
//         </div>
//         <div className="space-y-2">
//           <div className="relative flex items-start gap-2">
//             <img
//               alt={comment.commentCreator.name}
//               className="mt-0.5 h-8 w-8 rounded-full object-cover"
//               src={comment.commentCreator.photo}
//             />
//             <div className="min-w-0 flex-1">
//               <div className="relative inline-block max-w-full rounded-2xl bg-[#f0f2f5] px-3 py-2">
//                 <div className="flex items-start justify-between gap-2">
//                   <div>
//                     <p className="text-xs font-bold text-slate-900">
//                       {comment.commentCreator.name}
//                     </p>
//                     <p className="text-xs text-slate-500">
//                       @{comment.commentCreator.username} · -67s
//                     </p>
//                   </div>
//                 </div>
//                 <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
//                   {comment.content}
//                 </p>
//               </div>
//               <div className="mt-1.5 flex items-center justify-between px-1">
//                 <div className="flex items-center gap-4">
//                   <span className="text-xs font-semibold text-slate-400">
//                     -67s
//                   </span>
//                   <button className="text-xs font-semibold hover:underline disabled:opacity-60 text-slate-500">
//                     Like ({comment.likes})
//                   </button>
//                   <button className="text-xs font-semibold transition hover:underline disabled:opacity-60 text-slate-500 hover:text-[#1877f2]">
//                     Reply
//                   </button>
//                 </div>
//                 <div className="relative" data-comment-menu-root="true">
//                   <button className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="16"
//                       height="16"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       stroke-width="2"
//                       stroke-linecap="round"
//                       stroke-linejoin="round"
//                       className="lucide lucide-ellipsis"
//                       aria-hidden="true"
//                     >
//                       <circle cx="12" cy="12" r="1"></circle>
//                       <circle cx="19" cy="12" r="1"></circle>
//                       <circle cx="5" cy="12" r="1"></circle>
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="mt-3">
//           <CommentReplies postId={postId} commentId={comment._id} />
//         </div>
//       </div>
//     </>
//   );
// }
{
  /* <div className="flex items-start gap-2">
            <img
              alt="Ahmed Ziat"
              className="h-9 w-9 rounded-full object-cover"
              src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linked-posts/1797017449063-922f80b7-5005-4d97-93a4-12e07520b15a-sunset.webp"
            />
            <div
              className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white"
              data-comment-mention-root="true"
            >
              <textarea
                rows={1}
                placeholder="Comment as Ahmed Ziat..."
                className="max-h-[140px] min-h-[40px] w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500"
                style={{ height: "40px" }}
              ></textarea>
              <div className="mt-1 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-image"
                      aria-hidden="true"
                    >
                      <rect
                        width="18"
                        height="18"
                        x="3"
                        y="3"
                        rx="2"
                        ry="2"
                      ></rect>
                      <circle cx="9" cy="9" r="2"></circle>
                      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
                    </svg>
                    <input accept="image/*" className="hidden" type="file" />
                  </label>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-amber-500"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-smile"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                      <line x1="9" x2="9.01" y1="9" y2="9"></line>
                      <line x1="15" x2="15.01" y1="9" y2="9"></line>
                    </svg>
                  </button>
                </div>
                <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-send-horizontal"
                    aria-hidden="true"
                  >
                    <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"></path>
                    <path d="M6 12h16"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div> */
}

import { useContext, useState } from "react";
import CreateReply from "../CreateReply/CreateReply";
import { AuthContext } from "../../Context/AuthContext";
import { useMutation } from "@tanstack/react-query";

import axios from "axios";
import toast from "react-hot-toast";
import { LikeComment } from "../../Services/Comment.service";
function timeAgo(date: string) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
export default function ReplyCard({
  postId,
  comment,
}: {
  postId: string;
  comment: BaseComment;
}) {
  const [showReply, setShowReply] = useState(false);
  const { token } = useContext(AuthContext);
  const { mutate, isPending } = useMutation({
    mutationKey: ["likeComment", postId, comment._id],
    mutationFn: () => LikeComment(token!, postId, comment._id),
    onSuccess: (res) => {
      toast.success(res.message);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
      }
    },
  });
  return (
    <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
      {/* Parent Comment */}
      <div className="space-y-2">
        <div className="relative flex items-start gap-2">
          <img
            alt={comment.commentCreator.name}
            className="mt-0.5 h-8 w-8 rounded-full object-cover"
            src={comment.commentCreator.photo}
          />

          <div className="min-w-0 flex-1">
            <div className="relative inline-block max-w-full rounded-2xl bg-[#f0f2f5] px-3 py-2">
              <p className="text-xs font-bold text-slate-900">
                {comment.commentCreator.name}
              </p>

              <p className="text-xs text-slate-500">
                @{comment.commentCreator.username}
              </p>

              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
                {comment.content}
              </p>

              {comment.image && (
                <img
                  src={comment.image}
                  alt="Comment"
                  className="mt-2 max-h-60 rounded-xl object-cover"
                />
              )}
            </div>

            {/* Comment Actions */}
            <div className="mt-1.5 flex items-center gap-4 px-1">
              <span className="text-xs font-semibold text-slate-400">
                {timeAgo(
                  new Date(comment.createdAt).toLocaleDateString("en-US"),
                )}
              </span>

              <button
                onClick={() => mutate()}
                disabled={isPending}
                type="button"
                className="text-xs font-semibold text-slate-500 hover:text-blue-600"
              >
                Like ({comment.likes.length})
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowReply((prev) => !prev);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-blue-600"
              >
                Reply
              </button>
            </div>

            {/* Create Reply */}
            {showReply && (
              <div className="mt-3">
                <CreateReply postId={postId} commentId={comment._id} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Existing Replies */}
      <div className="mt-3">
        <CommentReplies postId={postId} commentId={comment._id} />
      </div>
    </div>
  );
}
