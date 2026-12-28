import { useContext, useRef, useState } from "react";
import { LuMaximize, LuCamera, LuTrash2 } from "react-icons/lu";
import { userDataContext } from "../../Context/UserDataContext";
import { Modal, ModalBody, ModalHeader } from "flowbite-react";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadPhoto } from "../../Services/UserInfo.service";
import axios from "axios";
import { AuthContext } from "../../Context/AuthContext";

export default function CoverButton() {
  const { userData } = useContext(userDataContext);
  const { token } = useContext(AuthContext);
  const [openModal, setOpenModal] = useState(false);
  const inputFile = useRef<HTMLInputElement | null>(null);
  const query = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["uploadPhoto"],
    mutationFn: (fd: FormData) => uploadPhoto(token!, fd),
    onSuccess: (res) => {
      toast.success(res.message);
      if (inputFile.current) {
        inputFile.current.value = "";
      }
      query.invalidateQueries({ queryKey: ["userData"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data.message);
      }
    },
  });
  function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const fd = new FormData();
      fd.append("cover", file);
      mutate(fd);
    }
  }

  return (
    <>
      <div className="group relative h-52 bg-slate-300 sm:h-72">
        {/* Cover Image */}
        {userData?.cover && (
          <img
            src={userData.cover}
            alt="Profile cover"
            className="h-full w-full object-cover"
          />
        )}

        {/* Cover Actions */}
        <div className="absolute right-4 top-4 flex flex-wrap justify-end gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100">
          {/* View Cover */}
          <button
            onClick={() => setOpenModal(true)}
            type="button"
            className="flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 text-sm font-semibold text-white hover:bg-black/70"
          >
            <LuMaximize size={18} />
            View cover
          </button>

          {/* Change Cover */}
          <input onChange={getImgFile} ref={inputFile} type="file" hidden />
          <button
            disabled={isPending}
            onClick={() => inputFile.current?.click()}
            type="button"
            className="flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 text-sm font-semibold text-white hover:bg-black/70"
          >
            <LuCamera size={18} />
            Change cover
          </button>

          {/* Remove Cover */}
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-red-600/80 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            <LuTrash2 size={18} />
            Remove
          </button>
        </div>
      </div>
      <Modal
        size="lg"
        dismissible
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <ModalHeader className="text-center">Cover Profile Picture</ModalHeader>

        <ModalBody>
          <div className="flex justify-center">
            <img
              src={userData?.cover}
              alt={userData?.name ?? "Cover Profile photo"}
              className="max-h-[90vh] max-w-full rounded-xl object-contain"
            />
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
