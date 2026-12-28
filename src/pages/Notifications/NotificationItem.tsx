import type { Notification } from "../../PostType/Notification";
import MarkNotificationAsRead from "./MarkNotificationAsRead";

export default function NotificationItem({
  notification,
}: {
  notification: Notification;
}) {
  const { actor, entity, type, isRead, createdAt, _id } = notification;

  function getNotificationMessage() {
    switch (type) {
      case "like_post":
        return "liked your post";

      case "comment_post":
        return "commented on your post";

      case "share_post":
        return "shared your post";

      default:
        return "interacted with your post";
    }
  }

  return (
    <div
      className={`flex items-center justify-between gap-3 p-4 rounded-xl border mb-3 ${
        isRead ? "bg-white border-slate-200" : "bg-blue-50 border-blue-200"
      }`}
    >
      {/* Actor Information */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <img
          src={actor.photo}
          alt={actor.name}
          className="w-12 h-12 rounded-full object-cover"
        />

        <div className="flex-1 min-w-0">
          {/* Notification Message */}
          <p className="text-slate-800">
            <span className="font-bold">{actor.name}</span>{" "}
            {getNotificationMessage()}
          </p>

          {/* Post Content */}
          {!entity.unavailable && entity.body && (
            <p className="text-sm text-slate-500 mt-1 truncate">
              {entity.body}
            </p>
          )}

          {/* Comment Content */}
          {type === "comment_post" && entity.topComment?.content && (
            <p className="text-sm text-slate-600 mt-1">
              Comment: {entity.topComment.content}
            </p>
          )}

          {/* Unavailable Post */}
          {entity.unavailable && (
            <p className="text-sm text-slate-400 mt-1">Post unavailable</p>
          )}

          {/* Date */}
          <p className="text-xs right-2 text-slate-400 mt-2">
            {new Date(createdAt).toLocaleString()}
          </p>
          <MarkNotificationAsRead
            isRead={isRead}
            type={type}
            notificationId={_id}
          />
        </div>
      </div>

      {/* Read Status */}
      {!isRead && (
        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0" />
      )}
    </div>
  );
}
