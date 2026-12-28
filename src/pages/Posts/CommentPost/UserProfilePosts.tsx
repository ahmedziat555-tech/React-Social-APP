import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../../Context/AuthContext";
import { getUserPosts } from "../../../Services/Auth.service";
import PostCard from "../PostCard";
import type { Post } from "../../../PostType/Post.Type";

export default function UserProfilePosts({ userId }: { userId: string }) {
  const { token } = useContext(AuthContext);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["UserPosts", userId],
    queryFn: () => getUserPosts(token!, userId),
    enabled: !!token && !!userId,
    select: (data) => data?.data,
  });

  if (isLoading) return <p>Loading posts...</p>;

  if (isError) return <p>Failed to load posts.</p>;

  return (
    <div>
      {data?.posts?.length === 0 && (
        <p className="text-center text-slate-500">No posts yet.</p>
      )}

      {data?.posts?.map((post: Post) => (
        <PostCard key={post._id} post={post} viewDetailsFlag={true} />
      ))}
    </div>
  );
}
