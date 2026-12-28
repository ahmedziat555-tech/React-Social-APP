import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { getCommentReplies } from "../../Services/Comment.service";
import axios from "axios";
import toast from "react-hot-toast";

export default function CommentReplies({
  PostId,
  commentId,
}: {
  PostId: string;
  commentId: string;
}) {
  const { token } = useContext(AuthContext);

  const { data, isError, isLoading, error } = useQuery({
    queryKey: ["commentReply"],
    queryFn: () => getCommentReplies(token!, PostId, commentId),
    enabled: !!token && !!PostId && !!commentId,
  });
  console.log(data);

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {isError &&
        axios.isAxiosError(error) &&
        toast.error(error.response?.data.message)}
      {/* {isSuccess && toast.success(data.message)} */}
    </>
  );
}
