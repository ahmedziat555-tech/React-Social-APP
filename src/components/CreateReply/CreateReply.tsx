import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { createCommentReplie } from "../../Services/Comment.service";
import toast from "react-hot-toast";
import axios from "axios";
import { LuImage, LuSend, LuSmile } from "react-icons/lu";
import { useForm } from "react-hook-form";
import { userDataContext } from "../../Context/UserDataContext";
// export type CreateReplyType = {
//   content: string | null;
// };
// export default function CreateReply({
//   postId,
//   commentId,
// }: {
//   postId: string;
//   commentId: string;
// }) {
//   const { token } = useContext(AuthContext);
//   const { userData } = useContext(userDataContext);

//   const inputFile = useRef<HTMLInputElement | null>(null);
//   const [imgFile, setImgFile] = useState<File | null>(null);

//   const query = useQueryClient();

//   const { register, handleSubmit, reset } = useForm<CreateReplyType>({
//     defaultValues: {
//       content: "",
//     },
//   });

//   const { mutate, isPending } = useMutation({
//     mutationKey: ["createCommentReply", postId, commentId],

//     mutationFn: (fd: FormData) =>
//       createCommentReplie(token!, postId, commentId, fd),

//     onSuccess: (res) => {
//       toast.success(res.message);

//       query.invalidateQueries({
//         queryKey: ["commentReplies", postId, commentId],
//       });

//       reset();
//       setImgFile(null);

//       if (inputFile.current) {
//         inputFile.current.value = "";
//       }
//     },

//     onError: (err) => {
//       if (axios.isAxiosError(err)) {
//         toast.error(err.response?.data.message);
//       }
//     },
//   });

//   function submitReplyForm(data: CreateReplyType) {
//     const fd = new FormData();

//     if (data.content?.trim()) {
//       fd.append("content", data.content);
//     }

//     if (imgFile) {
//       fd.append("image", imgFile);
//     }

//     if (!data.content?.trim() && !imgFile) {
//       toast.error("Write a reply or select an image.");
//       return;
//     }

//     mutate(fd);
//   }

//   function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
//     const file = e.target.files?.[0];

//     if (file) {
//       setImgFile(file);
//     }
//   }

//   return (
//     <>
//       <span>Replying to Quyn Frederick</span>

//       <form
//         onSubmit={handleSubmit(submitReplyForm)}
//         className="flex items-start gap-3"
//       >
//         <img
//           src={userData?.photo}
//           alt={userData?.name}
//           className="w-11 h-11 shrink-0 rounded-full object-cover"
//         />

//         <div className="min-w-0 flex-1 rounded-3xl border border-slate-200 bg-[#eff1f6] px-5 py-4">
//           <textarea
//             {...register("content")}
//             rows={2}
//             placeholder="Write a reply..."
//             className="w-full resize-none bg-transparent text-slate-800 placeholder:text-slate-500 focus:outline-none"
//           />

//           {imgFile && (
//             <p className="text-sm text-slate-500">Selected: {imgFile.name}</p>
//           )}

//           <div className="mt-2 flex items-center justify-between">
//             <div className="flex items-center gap-4 text-slate-600">
//               <input onChange={getImgFile} ref={inputFile} type="file" hidden />

//               <button
//                 type="button"
//                 onClick={() => inputFile.current?.click()}
//                 aria-label="Add photo"
//               >
//                 <LuImage size={22} />
//               </button>

//               <button type="button" aria-label="Add emoji">
//                 <LuSmile size={22} />
//               </button>
//             </div>

//             <button
//               type="submit"
//               disabled={isPending}
//               aria-label="Send reply"
//               className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white flex items-center justify-center"
//             >
//               <LuSend size={20} />
//             </button>
//           </div>
//         </div>
//       </form>
//     </>
//   );
// }

export type CreateReplyType = {
  content: string | null;
};

export default function CreateReply({
  postId,
  commentId,
}: {
  postId: string;
  commentId: string;
}) {
  const { token } = useContext(AuthContext);
  const { userData } = useContext(userDataContext);

  const inputFile = useRef<HTMLInputElement | null>(null);
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  const query = useQueryClient();

  const { register, handleSubmit, reset } = useForm<CreateReplyType>({
    defaultValues: {
      content: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationKey: ["createCommentReply", postId, commentId],

    mutationFn: (fd: FormData) =>
      createCommentReplie(token!, postId, commentId, fd),

    onSuccess: (res) => {
      toast.success(res.message);

      query.invalidateQueries({
        queryKey: ["commentReplies", postId, commentId],
      });

      reset();
      setImgFile(null);

      if (inputFile.current) {
        inputFile.current.value = "";
      }
    },

    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to send reply");
      } else {
        toast.error("Something went wrong");
      }
    },
  });

  function submitReplyForm(data: CreateReplyType) {
    const fd = new FormData();

    const content = data.content?.trim();

    if (content) {
      fd.append("content", content);
    }

    if (imgFile) {
      fd.append("image", imgFile);
    }

    if (!content && !imgFile) {
      toast.error("Write a reply or select an image.");
      return;
    }

    mutate(fd);
  }

  function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      setImgFile(file);
      const url = URL.createObjectURL(file);
      setImgSrc(url);
    }
  }

  function removeImage() {
    setImgFile(null);

    if (inputFile.current) {
      inputFile.current.value = "";
    }
  }

  return (
    <>
      <span className="mb-3 block text-sm text-slate-500">
        Replying to a comment
      </span>

      <form
        onSubmit={handleSubmit(submitReplyForm)}
        className="flex items-start gap-3"
      >
        <img
          src={userData?.photo}
          alt={userData?.name}
          className="w-11 h-11 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1 rounded-3xl border border-slate-200 bg-[#eff1f6] px-5 py-4">
          <textarea
            {...register("content")}
            rows={2}
            placeholder="Write a reply..."
            className="w-full resize-none bg-transparent text-slate-800 placeholder:text-slate-500 focus:outline-none"
          />

          {imgFile && (
            <>
              <div className="w-full mt-3 text-sm flex justify-between items-center gap-3 rounded-lg bg-gray-50 p-2">
                <span className="truncate text-gray-600">{imgFile.name}</span>
                <button
                  type="button"
                  className="bg-red-50 text-red-600 rounded-lg p-2 text-center"
                  onClick={removeImage}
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

          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-4 text-slate-600">
              <input
                onChange={getImgFile}
                ref={inputFile}
                type="file"
                accept="*"
                hidden
              />

              <button
                className="hover:text-green-400"
                type="button"
                onClick={() => inputFile.current?.click()}
                aria-label="Add photo"
              >
                <LuImage size={22} />
              </button>

              <button
                className="hover:text-amber-300"
                type="button"
                aria-label="Add emoji"
              >
                <LuSmile size={22} />
              </button>
            </div>

            <button
              type="submit"
              disabled={isPending}
              aria-label="Send reply"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {isPending ? (
                <span className="text-xs">...</span>
              ) : (
                <LuSend size={20} />
              )}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
