import { useState } from "react";

import {
  LuNewspaper,
  LuSparkles,
  LuEarth,
  LuBookmark,
  LuSearch,
  LuUsers,
} from "react-icons/lu";
import Posts from "../Posts/Posts";
import Saved from "../Saved/Saved";
import SuggestedFriends from "../../components/Suggestion/SuggestedFriends";
import CreatePost from "../../components/CreatePost/CreatePost";
import UserPosts from "../../components/UserPosts/UserPosts";

const cardClass = "bg-white rounded-3xl border border-slate-200 shadow-sm";

const menuLinks = [
  { label: "Feed", icon: LuNewspaper },
  { label: "My Posts", icon: LuSparkles },
  { label: "Community", icon: LuEarth },
  { label: "Saved", icon: LuBookmark },
];

function sideLinkClass(active: boolean) {
  return `flex items-center gap-3 h-11 px-4 rounded-xl font-semibold transition-colors ${
    active ? "bg-blue-50 text-blue-600" : "text-slate-800 hover:bg-slate-100"
  }`;
}

export default function Feed() {
  const [activeTap, setActiveTap] = useState("My Posts");

  const [search, setSearch] = useState("");

  return (
    <>
      <title>Feed Page</title>
      <main
        className="bg-[#eff1f6] min-h-screen"
        style={{ fontFamily: "'Titillium Web', sans-serif" }}
      >
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-start gap-6 px-4 py-6 lg:grid-cols-[230px_minmax(0,1fr)_350px]">
          {/* Left Sidebar */}
          <aside className={`${cardClass} p-3 lg:sticky lg:top-24`}>
            <ul className="flex flex-col gap-2">
              {menuLinks.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <button
                    onClick={() => setActiveTap(label)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold transition-colors ${sideLinkClass(
                      activeTap === label,
                    )}`}
                  >
                    <Icon size={22} />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Center Content */}
          <main className="flex min-w-0 flex-col gap-6">
            <div className="mx-auto w-full max-w-3xl">
              <CreatePost />
            </div>

            {activeTap === "Feed" && <Posts />}

            {activeTap === "My Posts" && <UserPosts />}
            {activeTap === "Community" && <Posts />}
            {activeTap === "Saved" && <Saved />}
          </main>

          {/* Right Sidebar */}
          <aside className={`${cardClass} p-5 lg:sticky lg:top-24`}>
            <div className="mb-4 flex items-center gap-2">
              <LuUsers size={22} className="text-blue-600" />
              <h3 className="text-lg font-bold text-slate-900">
                Suggested Friends
              </h3>
            </div>

            <div className="relative mb-4">
              <LuSearch
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search friends..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <SuggestedFriends />
          </aside>
        </div>
      </main>
    </>
  );
}
