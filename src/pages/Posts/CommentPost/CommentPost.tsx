import { useContext, useState } from "react";
import CommentDropdown from "../../../components/CommentDropdown/CommentDropdown";
import type { Post, TopComment } from "../../../PostType/Post.Type";
import { userDataContext } from "../../../Context/UserDataContext";
import ReplyHeader from "../../../components/ReplyCard/ReplyHeader";

// export default function CommentPost({
//   comment,
//   postId,
//   post,
// }: {
//   comment: TopComment;
//   postId: string;
//   post: Post;
// }) {
//   const { userData } = useContext(userDataContext);
//   return (
//     <>
//       <div className="my-2 mx-1 max-w-lg flex gap-3 rounded-md bg-slate-50 p-2 text-black shadow">
//         {/* Photo */}
//         <div className="mt-2">
//           <img
//             className="w-10 rounded-full shadow  border-2 border-emerald-400 shadow-emerald-400"
//             src={comment?.commentCreator.photo}
//             alt={comment?.commentCreator.name}
//             srcSet={""}
//           />
//         </div>
//         {/* Content */}
//         <div>
//           {/* Header */}
//           <div className="flex items-center justify-between py-1 pr-2">
//             {/* Author */}
//             <div className="flex justify-center items-center gap-2">
//               <a href="#" className="text-blue-400 hover:underline">
//                 {comment?.commentCreator.name}
//               </a>
//               <span className="text-sm font-thin text-gray-500">
//                 {`${new Date(comment.createdAt).toLocaleDateString("en-US", {
//                   day: "2-digit",
//                 })}
//                  days`}
//               </span>
//             </div>
//             {/* here */}
//           {(userData?._id === comment.commentCreator._id ||
//   userData?._id === post.user._id) && (
//   <CommentDropdown
//     postId={postId}
//     commentId={comment._id}
//     commentContent={comment.content}
//     post={post}
//     commentCreatorId={comment.commentCreator._id}
//     key={comment._id}
//   />
// )}
//           </div>
//           {/* Context */}
//           <div className="p-1">
//             <p className="text-gray-900 border-l-2 px-1 border-blue-500 bg-gray-100 rounded w-full">
//               {comment?.content}
//             </p>
//           </div>
//           {/* View All Comments */}
//           <button
//             type="button"
//             className="mt-2 text-sm font-semibold text-blue-600 hover:underline"
//           >
//             View all comments
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }
export default function CommentPost({
  comment,
  postId,
  post,
}: {
  comment: TopComment;
  postId: string;
  post: Post;
}) {
  const { userData } = useContext(userDataContext);

  const [showReplies, setShowReplies] = useState(false);

  const isCommentOwner = userData?._id === comment.commentCreator._id;
  const isPostOwner = userData?._id === post.user._id;

  return (
    <div className="my-2 mx-1 max-w-lg flex gap-3 rounded-md bg-slate-50 p-2 text-black shadow">
      {/* Photo */}
      <div className="mt-2">
        <img
          className="w-10 rounded-full border-2 border-emerald-400 shadow shadow-emerald-400"
          src={comment.commentCreator.photo}
          alt={comment.commentCreator.name}
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        {/* Header */}
        <div className="flex items-center justify-between py-1 pr-2">
          <div className="flex items-center gap-2">
            <a href="#" className="text-blue-400 hover:underline">
              {comment.commentCreator.name}
            </a>

            <span className="text-sm font-thin text-gray-500">
              {new Date(comment.createdAt).toLocaleDateString("en-US", {
                day: "2-digit",
              })}
            </span>
          </div>

          {/* Comment Dropdown */}
          {(isCommentOwner || isPostOwner) && (
            <CommentDropdown
              postId={postId}
              commentId={comment._id}
              commentContent={comment.content!}
              commentCreatorId={comment.commentCreator._id}
              post={post}
            />
          )}
        </div>

        {/* Comment Content */}
        <div className="rounded bg-gray-100 border-l-2 border-blue-500 p-1">
          <p className="text-gray-900">{comment.content}</p>
        </div>

        {/* Actions */}
        <div className="mt-2 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setShowReplies((prev) => !prev)}
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            {showReplies ? "Hide replies" : "Reply"}
          </button>

          <span className="text-sm text-gray-500">
            {comment.repliesCount ?? 0} replies
          </span>
        </div>

        {/* Replies */}
        {showReplies && (
          <div className="mt-3">
            <ReplyHeader comment={comment} postId={postId} />
          </div>
        )}
      </div>
    </div>
  );
}
