import { useContext } from "react";
import { LuMail, LuUsers } from "react-icons/lu";
import { userDataContext } from "../../Context/UserDataContext";
import { FaBookmark } from "react-icons/fa";
import Uploadphoto from "../UploadPhoto/Uploadphoto";
import CoverButton from "../UploadPhoto/CoverButton";

export default function ProfileInfo() {
  const { userData } = useContext(userDataContext);
  const statistics = [
    { label: "FOLLOWERS", value: userData?.followersCount },
    { label: "FOLLOWEING", value: userData?.followingCount },
    { label: "BOOKMARKS", value: userData?.bookmarksCount },
  ];
  const details = [
    { label: "SAVED POSTS", icon: FaBookmark, value: userData?.bookmarksCount },
  ];
  return (
    <section className="mt-2 mb-5 mx-auto w-full max-w-screen-2xl overflow-hidden rounded-3xl bg-white shadow-md">
      {/* Cover: hovering it reveals the buttons */}
      <CoverButton />
      {/* User Info */}
      <div className="relative -mt-20 mx-3 rounded-3xl bg-gradient-to-b from-slate-100 to-white p-4 pb-10 sm:mx-10 sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-center gap-5">
            {/* Profile Image */}
            <Uploadphoto />

            {/* User Information */}
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">
                {userData?.name}
              </h1>

              <p className="text-lg text-slate-500 sm:text-2xl">
                @{userData?.username}
              </p>

              <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1 text-sm font-bold text-blue-700">
                <LuUsers size={16} />
                Route Posts member
              </span>
            </div>
          </div>
          {/* Statistics */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {statistics.map((card) => {
              return (
                <>
                  <div className="rounded-2xl border border-slate-200 bg-white px-2 py-4 text-center sm:min-w-52">
                    <p className="text-xs font-bold uppercase text-slate-500 sm:text-sm">
                      {card.label}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-slate-900">
                      {card.value}
                    </p>
                  </div>
                </>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[1.85fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="font-bold text-slate-800">About</h2>
            <p className="mt-4 flex items-center gap-3 break-all text-slate-600">
              <LuMail size={18} className="shrink-0" />
              {userData?.email}
            </p>
            <p className="mt-3 flex items-center gap-3 text-slate-600">
              <LuUsers size={18} className="shrink-0" />
              Active on Route Posts
            </p>
          </div>

          <div className="grid gap-4">
            {/* Saved Post  */}

            <div className="rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
              <p className="text-sm font-bold uppercase text-blue-800">
                {details[0].label}
              </p>
              <p className="flex  items-center gap-2 mt-1 text-3xl font-extrabold text-slate-900">
                <FaBookmark size={20} /> {details[0].value}
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
              <p className="text-sm font-bold uppercase text-blue-800">
                My posts
              </p>
              <p className="flex gap-2 mt-1 text-3xl font-extrabold text-slate-900">
                0
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
