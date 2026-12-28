import {
  LuEarth,
  LuLock,
  LuMessageCircle,
  LuRepeat2,
  LuUsers,
} from "react-icons/lu";
import LikePost from "../../components/LikePost/LikePost";
import SharePost from "../../components/SharePost/SharePost";
import { Link } from "react-router";
import PostDropdown from "../../components/PostDropdown/PostDropdown";
import type { Bookmark } from "../../PostType/Bookmark";
import { useContext, useState } from "react";
import { userDataContext } from "../../Context/UserDataContext";
import type { IconType } from "react-icons";
const privacyMap: Record<string, { label: string; icon: IconType }> = {
  public: { label: "Public", icon: LuEarth },
  followers: { label: "Followers", icon: LuUsers },
  following: { label: "Followers", icon: LuUsers },
  "only-me": { label: "Only me", icon: LuLock },
  only_me: { label: "Only me", icon: LuLock },
  private: { label: "Only me", icon: LuLock },
};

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
function Avatar({
  name,
  photo,
  size,
}: {
  name: string;
  photo?: string;
  size: string;
}) {
  if (photo) {
    return (
      <img
        src={photo}
        alt={name}
        className={`${size} shrink-0 rounded-full border-2 border-green-400 shadow-green-400 object-cover`}
      />
    );
  }
  return (
    <span
      className={`${size} shrink-0 rounded-full bg-[#002b8f] text-white font-bold flex items-center justify-center`}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}
export default function SavedPost({
  post,
  viewDetailsFlag,
}: {
  post: Bookmark;
  viewDetailsFlag: boolean;
}) {
  const [showComments, setShowComments] = useState(false);

  const { userData } = useContext(userDataContext);

  const privacy = privacyMap[post.privacy] ?? privacyMap.public;
  const PrivacyIcon = privacy.icon;

  return (
    <article className="my-7 mx-auto w-full max-w-3xl rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start gap-3">
        <Avatar
          name={post.user.name}
          photo={post.user.photo}
          size="w-12 h-12"
        />

        <div className="min-w-0 flex-1">
          <p className="leading-tight font-bold text-slate-900">
            {post.user.name}
          </p>

          <p className="flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
            <span>@{post.user.username}</span>
            <span>·</span>
            <span>{timeAgo(post.createdAt)}</span>
            <span>·</span>

            <span className="flex items-center gap-1">
              <PrivacyIcon size={14} />
              {privacy.label}
            </span>
          </p>
        </div>

        {userData?._id === post.user._id && <PostDropdown postId={post._id} />}
      </div>

      {/* Post Content */}
      {post.body && (
        <p className="mt-4 whitespace-pre-wrap text-slate-800">{post.body}</p>
      )}

      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="mt-3 w-full rounded-2xl object-cover"
        />
      )}

      {/* Counters */}
      <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-3 text-slate-500">
        <span>{post.likesCount} likes</span>

        <span className="flex items-center gap-4 text-sm sm:text-base">
          <span className="flex items-center gap-1.5">
            <LuRepeat2 size={16} />
            {post.sharesCount} shares
          </span>

          <span>{post.commentsCount} comments</span>

          {viewDetailsFlag && (
            <Link
              to={`/user/postdetails/${post._id}`}
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              View details
            </Link>
          )}
        </span>
      </div>

      <hr className="border-slate-200" />

      {/* Actions */}
      <div className="flex items-center justify-between px-4 py-1">
        <LikePost postId={post._id} />

        <button
          type="button"
          onClick={() => setShowComments((prev) => !prev)}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600"
        >
          <LuMessageCircle size={20} />
          Comment
        </button>

        <SharePost postId={post._id} />
      </div>

      {/* Comments */}
      {showComments && (
        <div className="mt-4">{/* Render your comments component here */}</div>
      )}
    </article>
  );
}
