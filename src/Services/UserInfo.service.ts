import axios from "axios";
// Still
export async function changePassword(
  token: string,
  password: string,
  newPassword: string,
) {
  const { data } = await axios.patch(
    "https://route-posts.routemisr.com/users/change-password",
    {
      password,
      newPassword,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}

export async function uploadPhoto(token: string, fd: FormData) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/users/upload-photo`,
    fd,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function getBookmarks(token: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/bookmarks`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function getFollowSuggestions(token: string, page: number = 1) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/suggestions?limit=10&page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
// FOLLOW / UNFOLLOW
export async function FollowUser(token: string, userId: string) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/users/${userId}/follow`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
export async function GetUserProfile(token: string, userId: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/${userId}/profile`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
