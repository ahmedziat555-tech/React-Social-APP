import { useRef, useState } from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { LuImage } from "react-icons/lu";
import { useForm } from "react-hook-form";
import type { createPostType } from "../CreatePost/CreatePost";
// export default function ModalComponent({
//   onUpdate,
//   openModal,
//   setOpenModal,
// }: {
//   onUpdate: (fd: FormData) => void;
//   openModal: boolean;
//   setOpenModal: (value: boolean) => void;
// }) {
//   const [imgFile, setImgFile] = useState<File | null>(null);

//   const [content, setContent] = useState("");
//   const inputfile = useRef<HTMLInputElement | null>(null);

//   const { register, handleSubmit } = useForm<createPostType>({
//     defaultValues: {
//       body: null,
//     },
//   });
//   //
//   function submitUpdatePostForm(data: createPostType) {
//     const fd = new FormData();
//     if (data.body) {
//       fd.append("body", data.body);
//     }
//     if (imgFile) {
//       fd.append("image", imgFile);
//     }
//     onUpdate(fd);
//     setOpenModal(false);
//   }
//   function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
//     if (e.target && e.target.files) {
//       setImgFile(e.target.files?.[0]);
//     }
//   }
//   return (
//     <>
//       <span onClick={() => setOpenModal(true)}>Edit</span>
//       <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
//         <ModalHeader>Terms of Service</ModalHeader>
//         <ModalBody>
//           <div className="space-y-6">
//             <form
//               id="updatePostForm"
//               onSubmit={handleSubmit(submitUpdatePostForm)}
//             >
//               {/* Textarea */}
//               <textarea
//                 {...register("body")}
//                 value={content}
//                 onChange={(e) => setContent(e.target.value)}
//                 rows={6}
//                 placeholder={`What's on your mind,?`}
//                 className="mt-4 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-0"
//               />

//               <hr className="my-4 border-slate-300" />

//               {/* Actions */}
//               <div className="flex items-center justify-between gap-3 flex-wrap">
//                 <div className="flex items-center gap-6">
//                   <div className="">
//                     <input
//                       onChange={getImgFile}
//                       ref={inputfile}
//                       type="file"
//                       hidden
//                     />
//                     <button
//                       onClick={() => inputfile.current?.click()}
//                       type="button"
//                       className="flex items-center gap-2 text-slate-700 hover:text-slate-900"
//                     >
//                       <LuImage size={22} className="text-emerald-600" />
//                       Photo/video
//                     </button>
//                   </div>

//                   <button
//                     type="button"
//                     className="flex items-center gap-2 text-slate-700 hover:text-slate-900"
//                   >
//                     <LuSmile size={22} className="text-amber-500" />
//                     Feeling/activity
//                   </button>
//                 </div>
//               </div>
//             </form>
//           </div>
//         </ModalBody>
//         <ModalFooter>
//           <Button type="submit" form="updatePostForm">
//             Update
//           </Button>
//           <Button color="alternative" onClick={() => setOpenModal(false)}>
//             Cancel
//           </Button>
//         </ModalFooter>
//       </Modal>
//     </>
//   );
// }

export default function ModalComponent({
  onUpdate,
  openModal,
  setOpenModal,
}: {
  onUpdate: (fd: FormData) => void;
  openModal: boolean;
  setOpenModal: (value: boolean) => void;
}) {
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const inputfile = useRef<HTMLInputElement | null>(null);

  const { register, handleSubmit, reset } = useForm<createPostType>({
    defaultValues: {
      body: null,
    },
  });

  // Submit Update Post
  function submitUpdatePostForm(data: createPostType) {
    const fd = new FormData();

    if (data.body?.trim()) {
      fd.append("body", data.body);
    }

    if (imgFile) {
      fd.append("image", imgFile);
    }

    onUpdate(fd);

    setOpenModal(false);
    reset();
    setImgFile(null);
    setImgSrc(null);
  }

  // Get Image File
  function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      setImgFile(file);
    }
    const url = URL.createObjectURL(file!);
    setImgSrc(url);
  }

  return (
    <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
      <ModalHeader>Edit Post</ModalHeader>

      <ModalBody>
        <form id="updatePostForm" onSubmit={handleSubmit(submitUpdatePostForm)}>
          {/* Post Content */}
          <textarea
            {...register("body")}
            rows={6}
            placeholder="What's on your mind?"
            className="mt-4 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-0"
          />

          <hr className="my-4 border-slate-300" />

          {/* Image Upload */}
          <div className="flex items-center gap-6">
            <input onChange={getImgFile} ref={inputfile} type="file" hidden />

            <button
              onClick={() => inputfile.current?.click()}
              type="button"
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900"
            >
              <LuImage size={22} className="text-emerald-600" />
              Photo/video
            </button>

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
          </div>
        </form>
      </ModalBody>

      <ModalFooter>
        <Button type="submit" form="updatePostForm">
          Update
        </Button>

        <Button color="alternative" onClick={() => setOpenModal(false)}>
          Cancel
        </Button>
      </ModalFooter>
    </Modal>
  );
}
