import axios from "axios";

export async function getAllComments(postId: string, token: string) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
export async function createComment(
  token: string,
  postId: string,
  fd: FormData,
) {
  const { data } = await axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}/comments`,
    method: `post`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: fd,
  });
  return data;
}

export async function getCommentReplies(
  token: string,
  postId: string,
  commentId: string,
) {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}

export async function createCommentReplie(
  token: string,
  postId: string,
  commentId: string,
  fd: FormData,
) {
  const { data } = await axios.post(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies`,
    fd,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function updateComment(
  token: string,
  postId: string,
  commentId: string,
  fd: FormData,
) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    fd,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}

export async function deleteComment(
  token: string,
  postId: string,
  commentId: string,
) {
  const { data } = await axios.delete(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
// still
export async function LikeComment(
  token: string,
  postId: string,
  commentId: string,
) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/like`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
