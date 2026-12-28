import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { LuImage, LuSmile, LuSend } from "react-icons/lu";
import { AuthContext } from "../../Context/AuthContext";
import { createComment } from "../../Services/Comment.service";
import toast from "react-hot-toast";
import axios from "axios";
import sunset from "../../../public/sunset.webp";
export type CreateCommentType = {
  content: string | null;
};
export default function CreateComment({ postId }: { postId: string }) {
  const { token } = useContext(AuthContext);

  const inputFile = useRef<HTMLInputElement | null>(null);
  const [imgFile, setImgFile] = useState<File | null>(null);

  const query = useQueryClient();

  const { register, handleSubmit, reset } = useForm<CreateCommentType>({
    defaultValues: {
      content: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (fd: FormData) => createComment(token!, postId, fd),

    onSuccess: (data) => {
      toast.success(data.message);

      reset();
      setImgFile(null);

      if (inputFile.current) {
        inputFile.current.value = "";
      }

      query.invalidateQueries({ queryKey: ["commentPosts", postId] });
      query.invalidateQueries({ queryKey: ["posts"] });
      query.invalidateQueries({ queryKey: ["UserPosts"] });
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.message);
      }
    },
  });

  function submitCommentForm(data: CreateCommentType) {
    const fd = new FormData();

    if (data.content?.trim()) {
      fd.append("content", data.content);
    }

    if (imgFile) {
      fd.append("image", imgFile);
    }

    if (!data.content?.trim() && !imgFile) {
      toast.error("Write a comment or select an image.");
      return;
    }

    mutate(fd);
  }

  function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) setImgFile(file);
  }

  return (
    <form
      onSubmit={handleSubmit(submitCommentForm)}
      className="flex items-start gap-3"
    >
      {/* Avatar */}

      <img
        src={sunset}
        alt={"userName"}
        className="w-11 h-11 shrink-0 rounded-full object-cover"
      />

      {/* Input box */}
      <div className="min-w-0 flex-1 rounded-3xl border border-slate-200 bg-[#eff1f6] px-5 py-4">
        <textarea
          {...register("content")}
          rows={2}
          placeholder={`Comment as userName...`}
          className="w-full resize-none bg-transparent text-slate-800 placeholder:text-slate-500 focus:outline-none"
        />

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-4 text-slate-600">
            {/* Image Input File */}
            <div>
              <input onChange={getImgFile} ref={inputFile} type="file" hidden />
              <button
                onClick={() => inputFile.current?.click()}
                type="button"
                aria-label="Add photo"
                className="hover:text-green-400"
              >
                <LuImage size={22} />
              </button>
            </div>
            <button
              type="button"
              aria-label="Add emoji"
              className="hover:text-amber-300"
            >
              <LuSmile size={22} />
            </button>
          </div>

          <button
            type="submit"
            disabled={isPending}
            aria-label="Send comment"
            className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white flex items-center justify-center"
          >
            <LuSend size={20} />
          </button>
        </div>
      </div>
    </form>
  );
}
