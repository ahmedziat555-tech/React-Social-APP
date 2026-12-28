import { LuUserPlus } from "react-icons/lu";
import type { Suggestion } from "../../types/Suggestion";

export default function Suggestfriend({
  friend,
  onFollow,
  isPending,
}: {
  friend: Suggestion;
  onFollow: (id: string) => void;
  isPending: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-3">
        <div className="flex items-center gap-3">
          <img
            className="h-12 w-12 shrink-0 rounded-full bg-slate-300 object-cover"
            src={friend.photo}
            alt={friend.name}
          />

          <div className="min-w-0 flex-1">
            <p className="truncate font-bold text-slate-900">{friend.name}</p>

            <p className="truncate text-sm text-slate-500">
              @{friend.username}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onFollow(friend._id)}
            disabled={isPending}
            className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-600 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LuUserPlus size={16} />
            {isPending ? "Following..." : "Follow"}
          </button>
        </div>

        <span className="self-start rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
          {friend.followersCount} followers
        </span>
      </div>
    </div>
  );
}
