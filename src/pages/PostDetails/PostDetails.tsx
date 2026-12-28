import { useQuery } from "@tanstack/react-query";
import { getSinglePost } from "../../Services/Post.service";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import SkeletonPost from "../Posts/SkeletonPost";
import PostCard from "../Posts/PostCard";
import { useParams } from "react-router";
import GetPostLikes from "../../components/GetPostLikes/GetPostLikes";

export default function PostDetails() {
  const { token } = useContext(AuthContext);
  const { postId } = useParams();

  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["PostDetails", postId],
    queryFn: () => getSinglePost(token!, postId!),
    enabled: !!token && !!postId,
  });

  if (isLoading) return <SkeletonPost />;

  if (isError) {
    return (
      <p className="text-red-500 text-center">
        {axios.isAxiosError(error)
          ? error.response?.data.message
          : "Something went wrong"}
      </p>
    );
  }

  const post = data?.data?.post;

  if (!post) return <p>Post not found.</p>;

  return (
    <section className="flex flex-col lg:flex-row justify-center items-start gap-5 my-7">
      <div className="w-full lg:max-w-2xl">
        <PostCard post={post} viewDetailsFlag={false} />
      </div>

      <div className="w-full lg:w-80 bg-white rounded-2xl shadow-sm border p-4">
        <h2 className="text-xl font-bold mb-4">People who liked this post</h2>

        <GetPostLikes postId={postId!} />
      </div>
    </section>
  );
}
