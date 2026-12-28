import axios from "axios";
import type { Post } from "../../PostType/Post.Type";
import PostCard from "./PostCard";
import toast from "react-hot-toast";
import SkeletonPost from "./SkeletonPost";
import { getAllPosts } from "../../Services/Post.service";
import { useAllPosts } from "../../hooks/useAllPosts";

export default function Posts() {
  const { data, error, isError, isLoading } = useAllPosts(
    "posts",
    getAllPosts,
    true,
  );
  return (
    <>
      {isError &&
        axios.isAxiosError(error) &&
        toast.error(error?.response?.data.message)}
      {isLoading && <SkeletonPost />}
      {data?.data.posts?.map((post: Post) => (
        <PostCard key={post._id} post={post} viewDetailsFlag={true} />
      ))}
    </>
  );
}
