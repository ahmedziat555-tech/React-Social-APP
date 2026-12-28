import { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { AuthContext } from "../../Context/AuthContext";
import {
  getNotifications,
  getUnReadCount,
} from "../../Services/Notification.service";

import NotificationItem from "./NotificationItem";
import type { Notification } from "../../PostType/Notification";
import MarkAllAsRead from "./MarkAllAsRead";

type Filter = "all" | "unread";

export default function NotificationsComponent() {
  const { token } = useContext(AuthContext);
  const [filter, setFilter] = useState<Filter>("all");

  // Get all notifications
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => getNotifications(token!),
    enabled: !!token,
  });

  // Get unread count
  const { data: unreadData } = useQuery({
    queryKey: ["unreadCount"],
    queryFn: () => getUnReadCount(token!),
    enabled: !!token,
  });

  const notifications = data?.data?.notifications ?? [];

  // Unread count from API
  const unreadCount = unreadData?.data?.unreadCount ?? 0;

  // Filter notifications
  const visible =
    filter === "unread"
      ? notifications.filter(
          (notification: Notification) => !notification.isRead,
        )
      : notifications;

  function pillClass(name: Filter) {
    return `h-10 px-5 rounded-full font-bold transition-colors ${
      filter === name
        ? "bg-blue-600 text-white"
        : "bg-slate-100 text-slate-800 hover:bg-slate-200"
    }`;
  }

  return (
    <main
      className="bg-[#eff1f6] min-h-screen"
      style={{ fontFamily: "'Titillium Web', sans-serif" }}
    >
      <div className="container mx-auto p-4">
        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-6 pb-5 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900">
                Notifications
              </h1>

              <p className="mt-1 text-slate-500">
                Realtime updates for likes, comments, shares, and follows.
              </p>

              {/* Filters */}
              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className={pillClass("all")}
                >
                  All
                </button>

                <button
                  type="button"
                  onClick={() => setFilter("unread")}
                  className={pillClass("unread")}
                >
                  Unread
                  {unreadCount > 0 && (
                    <span className="ml-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Mark all as read - API integration comes next */}
            <MarkAllAsRead unreadCount={unreadCount} />
          </div>

          <hr className="border-slate-200" />

          {/* Notifications List */}
          <div className="p-5">
            {isLoading && <p>Loading notifications...</p>}

            {isError && (
              <p className="text-red-500">Failed to load notifications.</p>
            )}

            {!isLoading && !isError && visible.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 py-10 text-center text-slate-500">
                {filter === "unread"
                  ? "No unread notifications."
                  : "No notifications yet."}
              </div>
            )}

            {!isLoading && !isError && (
              <div className="flex flex-col gap-3">
                {visible.map((notification: Notification) => (
                  <NotificationItem
                    key={notification._id}
                    notification={notification}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
