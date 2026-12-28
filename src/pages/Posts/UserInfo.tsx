import type { IconType } from "react-icons";
import { LuEarth, LuLock, LuUsers } from "react-icons/lu";
import type { Post } from "../../PostType/Post.Type";
import { Link } from "react-router";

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
export default function UserInfo({ post }: { post: Post }) {
  const privacy = privacyMap[post.privacy] ?? privacyMap.public;
  const PrivacyIcon = privacy.icon;

  return (
    <div className="flex items-center gap-3">
      <Link to={`/user/profile/${post.user._id}`}>
        <Avatar
          name={post.user.name}
          photo={post.user.photo}
          size="w-12 h-12"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <Link to={`/user/profile/${post.user._id}`}>
          <p className="font-bold text-slate-900 leading-tight hover:underline">
            {post.user.name}
          </p>
        </Link>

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
    </div>
  );
}
