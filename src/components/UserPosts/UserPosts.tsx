import { getUserPosts } from "../../Services/Auth.service";
import axios from "axios";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";
import PostCard from "../../pages/Posts/PostCard";
import type { Post } from "../../PostType/Post.Type";
import { useAllPosts } from "../../hooks/useAllPosts";

export default function UserPosts() {
  const { data, error, isError, isLoading } = useAllPosts(
    "UserPosts",
    getUserPosts,
  );
  return (
    <>
      {isError &&
        axios.isAxiosError(error) &&
        toast.error(error.response?.data.message)}
      {isLoading && <Skeleton />}
      {data?.posts.map((post: Post) => {
        return <PostCard key={post._id} post={post} viewDetailsFlag={true} />;
      })}
    </>
  );
}
