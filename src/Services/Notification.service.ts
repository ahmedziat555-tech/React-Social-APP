import axios from "axios";

export async function getNotifications(token: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${token} `,
      },
    },
  );
  return data;
}
export async function getUnReadCount(token: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/notifications/unread-count`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function markNotificationAsRead(
  token: string,
  notificationId: string,
) {
  const { data } = await axios.patch(
    `https://route-posts.routemisr.com/notifications/${notificationId}/read`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}

export async function markAllAsRead(token: string) {
  const { data } = await axios.patch(
    "https://route-posts.routemisr.com/notifications/read-all",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
