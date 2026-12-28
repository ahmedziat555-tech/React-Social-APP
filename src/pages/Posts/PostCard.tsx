import { useContext, useState } from "react";

import { LuMessageCircle, LuRepeat2 } from "react-icons/lu";
import type { Post } from "../../PostType/Post.Type";
import { Link } from "react-router";
import CommentPost from "./CommentPost/CommentPost";
import AllCommentsPost from "./AllCommentPosts/AllCommentsPost";
import CreateComment from "../CreateComment/CreateComment";
import PostDropdown from "../../components/PostDropdown/PostDropdown";
import { userDataContext } from "../../Context/UserDataContext";
import LikePost from "../../components/LikePost/LikePost";
import PostLikes from "../../components/PostLikes/PostLikes";
import SharePost from "../../components/SharePost/SharePost";
import UserInfo from "./UserInfo";

export default function PostCard({
  post,
  viewDetailsFlag,
}: {
  post: Post;
  viewDetailsFlag: boolean;
}) {
  const [liked, setLiked] = useState(false);
  // const [likes, setLikes] = useState(post.likesCount);
  const [showComments, setShowComments] = useState(false);
  const { userData } = useContext(userDataContext);

  return (
    <article className="my-7 mx-auto rounded-3xl border w-full max-w-3xl border-slate-200 bg-white shadow-sm p-5 ">
      {/* Header */}
      <div className="flex items-start gap-3">
        <UserInfo post={post} key={post._id} />
        <button
          type="button"
          aria-label="More options"
          className="p-2 rounded-full text-slate-500 hover:bg-slate-100"
        >
          {userData?._id === post.user._id && (
            <>
              <PostDropdown postId={post._id} />
            </>
          )}
        </button>
      </div>

      {/* Content: the text is NOT in post.image (that is the picture URL) */}
      {post.body && (
        <p className="mt-4 whitespace-pre-wrap text-slate-800">{post.body}</p>
      )}
      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="mt-3 w-full  rounded-2xl object-cover"
        />
      )}

      {/* Counters */}
      <div className="mt-6 mb-3 flex items-center justify-between gap-3 flex-wrap text-slate-500 ">
        <span className="flex items-center gap-2">
          <LikePost postId={post._id} />
        </span>

        <span className="flex items-center gap-4 text-sm sm:text-base">
          <span className="flex items-center gap-1.5">
            <LuRepeat2 size={16} />
            {post.sharesCount} shares
          </span>
          <span>{post.commentsCount} comments</span>
          {viewDetailsFlag && (
            <Link
              to={`/user/postdetails/${post._id}`}
              type="button"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              View details
            </Link>
          )}
        </span>
      </div>

      <hr className="border-slate-200" />

      {/* Actions */}
      <>
        <div className="flex justify-between items-center px-4 py-1">
          <button
            type="button"
            onClick={() => setLiked((prev) => !prev)}
            className={`flex items-center justify-center gap-2 h-11 rounded-xl hover:bg-slate-50 ${
              liked ? "text-blue-600 font-semibold" : "text-slate-700"
            }`}
          >
            <LikePost postId={post._id} key={post._id} />
          </button>

          <button
            type="button"
            onClick={() => {
              console.log("Comment button clicked");
              setShowComments((prev) => !prev);
            }}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600"
          >
            <LuMessageCircle size={20} />
            Comment
          </button>

          <SharePost postId={post._id} key={post.id} />
        </div>

        {showComments && (
          <div className="border-t border-slate-200 p-4">
            <AllCommentsPost postId={post._id} post={post} />
          </div>
        )}
      </>
      {/* Top comment */}
      {!showComments && viewDetailsFlag && post.topComment && (
        <div className="border-t border-slate-200 p-4">
          <CommentPost
            comment={post.topComment}
            postId={post._id}
            post={post}
          />
        </div>
      )}
      {/* Display All Comments */}
      {/* {!viewDetailsFlag && <AllCommentsPost postId={post.id} post={post} />} */}
      {/* Create Comment */}
      <CreateComment postId={post._id} />
      <PostLikes postId={post._id} />
    </article>
  );
}
