import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadPhoto } from "../../Services/UserInfo.service";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import { FaCamera } from "react-icons/fa";
import { HiOutlineViewfinderCircle } from "react-icons/hi2";
import { userDataContext } from "../../Context/UserDataContext";
import { Modal, ModalBody, ModalHeader } from "flowbite-react";

export default function Uploadphoto() {
  const { token } = useContext(AuthContext);
  const { userData } = useContext(userDataContext);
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
      fd.append("photo", file);
      mutate(fd);
    }
  }

  return (
    <>
      {/* Profile */}
      <div className="relative group shrink-0">
        <img
          src={userData?.photo}
          alt={userData?.name ?? "Profile photo"}
          className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-blue-100 sm:h-36 sm:w-36"
        />

        {/* Profile Image Actions */}
        <div className="absolute -bottom-1 left-1 right-1 flex items-center justify-between">
          <button
            onClick={() => setOpenModal(true)}
            type="button"
            aria-label="View profile photo"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-500 shadow-md transition-opacity group-hover:opacity-100 focus-visible:opacity-100 sm:opacity-0"
          >
            <HiOutlineViewfinderCircle size={24} />
          </button>
          <input onChange={getImgFile} ref={inputFile} type="file" hidden />
          <button
            disabled={isPending}
            onClick={() => inputFile.current?.click()}
            type="button"
            aria-label="Change profile photo"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white shadow-md transition-opacity group-hover:opacity-100 focus-visible:opacity-100 sm:opacity-0"
          >
            <FaCamera size={20} />
          </button>
        </div>
      </div>
      <Modal
        size="lg"
        dismissible
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <ModalHeader className="text-center">Profile Picture</ModalHeader>

        <ModalBody>
          <div className="flex justify-center">
            <img
              src={userData?.photo}
              alt={userData?.name ?? "Profile photo"}
              className="max-h-[70vh] max-w-full rounded-xl object-contain"
            />
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
