import React, { useContext, useRef, useState } from "react";
import {
  LuChevronDown,
  LuEarth,
  LuImage,
  LuLock,
  LuSend,
  LuSmile,
  LuUsers,
} from "react-icons/lu";
import { userDataContext } from "../../Context/UserDataContext";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createpost } from "../../Services/Post.service";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

const privacyOptions = [
  { value: "public", label: "Public", icon: LuEarth },
  { value: "followers", label: "Followers", icon: LuUsers },
  { value: "only-me", label: "Only me", icon: LuLock },
];
export type createPostType = {
  body: string | null;
};
export default function CreatePost() {
  const [imgFile, setImgFile] = useState<File | null>(null);
  const { userData } = useContext(userDataContext);
  const inputfile = useRef<HTMLInputElement | null>(null);
  const [content, setContent] = useState("");
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [privacy, setPrivacy] = useState("only-me");
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPrivacy =
    privacyOptions.find((option) => option.value === privacy) ??
    privacyOptions[2];
  const PrivacyIcon = currentPrivacy.icon;
  const { token } = useContext(AuthContext);
  const fd = new FormData();
  const query = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: () => createpost(token!, fd),
    onSuccess: (data) => {
      // Alret Success
      toast.success(data.message);
      // Rest Form
      reset();
      setImgFile(null);
      //   Display All Posts

      query.invalidateQueries({ queryKey: ["posts"] });
      query.invalidateQueries({ queryKey: ["UserPosts"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.message);
      }
    },
  });
  const { register, handleSubmit, reset } = useForm<createPostType>({
    defaultValues: {
      body: null,
    },
  });
  function submitCreatePostForm(data: createPostType) {
    if (data.body) fd.append("body", data.body);

    if (imgFile) fd.append("image", imgFile);
    mutate();
  }
  function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target && e.target.files) {
      setImgFile(e.target.files?.[0]);
      const url = URL.createObjectURL(e.target.files?.[0]);
      setImgSrc(url);
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(submitCreatePostForm)}
        className={`bg-white mx-auto rounded-3xl border border-slate-200 shadow-smp-5 p-6 w-full`}
      >
        {/* User + privacy */}
        <div className="flex items-center gap-4">
          <img
            src={userData?.photo}
            alt={userData?.name}
            className="w-12 h-12 shrink-0 rounded-full bg-[#002b8f] text-white text-xl font-bold flex items-center justify-center"
          />
          <div className="flex flex-col gap-1">
            <span className="font-bold text-slate-900 text-lg leading-tight">
              {userData?.name}
            </span>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 rounded-full px-4 py-1.5 text-sm text-slate-700"
              >
                <PrivacyIcon size={16} />
                {currentPrivacy.label}
                <LuChevronDown size={16} />
              </button>

              {menuOpen && (
                <ul className="absolute left-0 mt-1 w-40 z-10 bg-white border border-slate-200 rounded-2xl shadow-lg p-1">
                  {privacyOptions.map(({ value, label, icon: Icon }) => (
                    <li key={value}>
                      <button
                        type="button"
                        onClick={() => {
                          setPrivacy(value);
                          setMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-slate-100 ${
                          privacy === value
                            ? "text-blue-600 font-semibold"
                            : "text-slate-700"
                        }`}
                      >
                        <Icon size={16} />
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Textarea */}
        <textarea
          {...register("body")}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          placeholder={`What's on your mind, ${userData?.name}?`}
          className="mt-4 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-0"
        />

        <hr className="my-4 border-slate-300" />

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-6">
            <div className="">
              <input onChange={getImgFile} ref={inputfile} type="file" hidden />
              <button
                onClick={() => inputfile.current?.click()}
                type="button"
                className="flex items-center gap-2 text-slate-700 hover:text-slate-900"
              >
                <LuImage size={22} className="text-emerald-600" />
                Photo/video
              </button>
            </div>

            <button
              type="button"
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900"
            >
              <LuSmile size={22} className="text-amber-500" />
              Feeling/activity
            </button>
          </div>
          {imgFile && (
            <>
              <div className="w-full mt-3 text-sm flex justify-between items-center gap-3 rounded-lg bg-gray-50 p-2">
                <span className="truncate text-gray-600">{imgFile.name}</span>
                <button
                  type="button"
                  className="bg-red-50 text-red-600 rounded-lg p-2 text-center"
                  onClick={() => {
                    setImgFile(null);
                  }}
                >
                  Remove
                </button>
              </div>
              <div className=" w-full translateX-1/2  rounded-lg">
                {imgSrc && (
                  <img
                    src={imgSrc}
                    className="w-1/2  rounded-2xl"
                    alt={imgFile.name}
                  />
                )}
              </div>
            </>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white font-bold rounded-xl h-11 px-6"
          >
            Post
            <LuSend size={18} />
          </button>
        </div>
      </form>
    </>
  );
}
