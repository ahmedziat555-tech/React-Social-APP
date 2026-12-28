import { useContext } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-hot-toast";
import { ColorRing } from "react-loader-spinner";
import { AuthContext } from "../../Context/AuthContext";
import Suggestfriend from "./Suggestfriend";
import {
  FollowUser,
  getFollowSuggestions,
} from "../../Services/UserInfo.service";
import type { Suggestion } from "../../types/Suggestion";

export default function SuggestedFriends() {
  const { token } = useContext(AuthContext);
  const queryClient = useQueryClient();

  // Get Suggestions
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["Follow Suggest"],
    queryFn: () => getFollowSuggestions(token!),
    enabled: !!token,
  });

  // Follow Mutation
  const { mutate: followFriend, isPending } = useMutation({
    mutationFn: (userId: string) => FollowUser(token!, userId),
    // onSuccess: (data, userId) => {
    //   if (data.data.following) {
    //     queryClient.setQueryData(["Follow Suggest"], (oldData: any) => ({
    //       ...oldData,
    //       data: {
    //         ...oldData.data,
    //         suggestions: oldData.data.suggestions.filter(
    //           (friend: Suggestion) => friend._id !== userId,
    //         ),
    //       },
    //     }));

    //     queryClient.invalidateQueries({
    //       queryKey: ["Follow Suggest"],
    //     });

    //     toast.success("Following successfully");
    //   }
    // },
    onSuccess: (data) => {
      if (data.data.following) {
        toast.success("Following successfully");

        queryClient.invalidateQueries({
          queryKey: ["Follow Suggest"],
        });
      }
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Follow failed");
      }
    },
  });

  const suggestions = data?.data?.suggestions ?? [];

  return (
    <>
      {/* Loading */}
      {isLoading && (
        <div className="rounded-3xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm">
          <ColorRing
            visible={true}
            height="80"
            width="80"
            ariaLabel="color-ring-loading"
            wrapperStyle={{}}
            wrapperClass="color-ring-wrapper"
            colors={["#e15b64", "#f47e60", "#f8b26a", "#abbd81", "#849b87"]}
          />
        </div>
      )}

      {/* Error */}
      {isError &&
        axios.isAxiosError(error) &&
        toast.error(error.response?.data?.message || "Something went wrong")}

      {/* Suggestions */}
      {!isLoading &&
        suggestions.map((friend: Suggestion) => (
          <Suggestfriend
            friend={friend}
            key={friend._id}
            onFollow={followFriend}
            isPending={isPending}
          />
        ))}

      {/* Empty State */}
      {!isLoading && suggestions.length === 0 && (
        <p className="py-4 text-center text-slate-500">No friends found.</p>
      )}
    </>
  );
}
