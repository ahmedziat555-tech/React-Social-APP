import { LuUsers } from "react-icons/lu";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { GetUserProfile } from "../../Services/UserInfo.service";
import { Spinner } from "flowbite-react";
import axios from "axios";
import { useParams } from "react-router";
import UserProfilePosts from "./CommentPost/UserProfilePosts";
import type { User } from "../../types/user.type";

export default function UserProfile() {
  const { token } = useContext(AuthContext);
  const { userId } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["UserProfile", userId],
    queryFn: () => GetUserProfile(token!, userId!),
    enabled: !!token && !!userId,
  });

  if (isLoading) {
    return <Spinner aria-label="Loading user profile" />;
  }

  if (isError) {
    return (
      <p className="text-center text-red-500">
        {axios.isAxiosError(error)
          ? error.response?.data?.message
          : "Something went wrong"}
      </p>
    );
  }

  const user: User = data?.data?.user;

  if (!user) return <p>User not found.</p>;

  return (
    <section className="mt-2 mb-5 mx-auto w-full max-w-screen-2xl overflow-hidden rounded-3xl bg-white shadow-md">
      {/* Cover Image */}
      <div className="group relative h-52 bg-slate-300 sm:h-72">
        {user.cover && (
          <img
            src={user.cover}
            alt="Profile cover"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Profile Information */}
      <div className="flex items-center gap-5 p-5">
        <img
          src={user.photo}
          alt={user.name ?? "Profile photo"}
          className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-blue-100 sm:h-36 sm:w-36"
        />

        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">
            {user.name}
          </h1>

          <p className="text-lg text-slate-500 sm:text-2xl">@{user.username}</p>

          <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1 text-sm font-bold text-blue-700">
            <LuUsers size={16} />
            Route Posts member
          </span>
        </div>
      </div>
      <UserProfilePosts userId={userId!} key={user._id} />
    </section>
  );
}
