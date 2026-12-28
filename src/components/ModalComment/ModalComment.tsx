import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
// import type { Comment } from "../../PostType/Comment";
import { useForm } from "react-hook-form";

import type { CreateCommentType } from "../../pages/CreateComment/CreateComment";
import { useState } from "react";

export default function ModalComment({
  onUpdate,
  openModal,
  setOpenModal,
  commentContent,
}: {
  onUpdate: (fd: FormData) => void;
  openModal: boolean;
  setOpenModal: (value: boolean) => void;
  commentContent: string;
}) {
  const [imgFile, setImgFile] = useState<File | null>(null);
  const { register, handleSubmit, reset } = useForm<CreateCommentType>({
    defaultValues: {
      content: commentContent,
    },
  });
  function submitUpdateCommentForm(data: CreateCommentType) {
    const fd = new FormData();
    if (data.content) {
      fd.append("content", data.content);
    }
    if (imgFile) {
      fd.append("image", imgFile);
    }

    onUpdate(fd);

    setOpenModal(false);
    reset();
    setImgFile(null);
  }
  return (
    <>
      <Modal dismissible show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Edit Comment</ModalHeader>

        <ModalBody>
          <form
            id="updateCommentForm"
            onSubmit={handleSubmit(submitUpdateCommentForm)}
          >
            {/* Post Content */}
            <input
              {...register("content")}
              placeholder={``}
              className="mt-4 w-full  rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-0"
            />

            <hr className="my-4 border-slate-300" />
          </form>
        </ModalBody>

        <ModalFooter>
          <Button type="submit" form="updateCommentForm">
            Update
          </Button>

          <Button color="alternative" onClick={() => setOpenModal(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
