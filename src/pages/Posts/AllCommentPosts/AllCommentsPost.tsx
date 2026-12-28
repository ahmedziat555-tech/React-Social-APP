import { useQuery } from "@tanstack/react-query";
import { getAllComments } from "../../../Services/Comment.service";
import { useContext } from "react";
import { AuthContext } from "../../../Context/AuthContext";
import CommentPost from "../CommentPost/CommentPost";
import type { Post } from "../../../PostType/Post.Type";
import axios from "axios";
import toast from "react-hot-toast";
import type { Comment } from "../../../PostType/Comment";

export default function AllCommentsPost({
  postId,
  post,
}: {
  postId: string;
  post: Post;
}) {
  const { token } = useContext(AuthContext);
  const { data, isError, error } = useQuery({
    queryKey: ["commentPosts", postId],
    queryFn: () => getAllComments(postId, token!),
  });
  console.log(data);
  return (
    <>
      {isError &&
        axios.isAxiosError(error) &&
        toast.error(error.response?.data.message)}
      {data?.data?.comments?.map((comment: Comment) => {
        return (
          <>
            <CommentPost
              key={comment._id}
              comment={comment}
              postId={postId}
              post={post}
            />
          </>
        );
      })}
    </>
  );
}
