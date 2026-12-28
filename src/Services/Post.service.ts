import axios from "axios";

export async function getAllPosts(token: string) {
  const { data } = await axios.get("https://route-posts.routemisr.com/posts", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
}
export async function getHomeFeed(token: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/feed?only=following&limit=10`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
export async function getSinglePost(token: string, postId: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${postId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
export async function createpost(token: string, fd: FormData) {
  const { data } = await axios.post(
    `https://route-posts.routemisr.com/posts`,
    fd,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function updatePost(token: string, postId: string, fd: FormData) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}`,
    fd,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
export async function deletePost(token: string, postId: string) {
  const { data } = await axios.delete(
    `https://route-posts.routemisr.com/posts/${postId}`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
export async function likePost(token: string, postId: string) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/like`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}

export async function getPostLikes(token: string, postId: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${postId}/likes?page=1&limit=20`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function bookmarkPost(token: string, postId: string) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/bookmark`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function sharePost(token: string, postId: string, body: string) {
  const { data } = await axios.post(
    `https://route-posts.routemisr.com/posts/${postId}/share`,
    { body },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
