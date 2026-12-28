import { FiMoreHorizontal } from "react-icons/fi";
import { Dropdown, DropdownItem } from "flowbite-react";
import { FaEdit } from "react-icons/fa";
import { FaDeleteLeft } from "react-icons/fa6";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  bookmarkPost,
  deletePost,
  updatePost,
} from "../../Services/Post.service";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import ModalComponent from "../ModalComponent/ModalComponent";
import { CiBookmark } from "react-icons/ci";

export default function PostDropdown({ postId }: { postId: string }) {
  const { token } = useContext(AuthContext);
  const query = useQueryClient();

  const [openModal, setOpenModal] = useState(false);

  // Delete Mutation
  const { mutate: deleteMutate } = useMutation({
    mutationKey: ["deletedPost"],
    mutationFn: () => deletePost(token!, postId),

    onSuccess: (response) => {
      toast.success(response.message);
      query.invalidateQueries({ queryKey: ["UserPosts"] });
      query.invalidateQueries({ queryKey: ["posts"] });
      query.invalidateQueries({ queryKey: ["commentPosts", postId] });
    },

    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Delete failed");
      }
    },
  });

  // Update Mutation
  const { mutate: updateMutate } = useMutation({
    mutationKey: ["updatePost"],
    mutationFn: (fd: FormData) => updatePost(token!, postId, fd),

    onSuccess: (res) => {
      toast.success(res.message);
      query.invalidateQueries({ queryKey: ["UserPosts"] });
      query.invalidateQueries({ queryKey: ["posts"] });
    },

    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Update failed");
      }
    },
  });
  const { mutate: saveMutate } = useMutation({
    mutationKey: ["savePost"],
    mutationFn: () => bookmarkPost(token!, postId),
    onSuccess: (res) => {
      toast.success(res.message);
      query.invalidateQueries({ queryKey: ["UserPosts"] });
      query.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Update failed");
      }
    },
  });

  return (
    <>
      <Dropdown
        className="rounded-2xl truncate"
        label={<FiMoreHorizontal size={20} />}
      >
        <DropdownItem
          onClick={() => saveMutate()}
          className="text-slate-700 flex items-center gap-2 w-full rounded-3xl"
        >
          <CiBookmark size={19} />
          <span>Save post</span>
        </DropdownItem>
        <DropdownItem
          onClick={() => setOpenModal(true)}
          className="text-blue-700 flex items-center gap-2 w-full rounded-3xl"
        >
          <FaEdit size={19} />
          <span>Edit</span>
        </DropdownItem>

        <DropdownItem
          onClick={() => deleteMutate()}
          className="text-red-500 flex items-center gap-2 w-full rounded-3xl"
        >
          <FaDeleteLeft size={19} />
          <span>Delete</span>
        </DropdownItem>
      </Dropdown>

      <ModalComponent
        openModal={openModal}
        setOpenModal={setOpenModal}
        onUpdate={updateMutate}
      />
    </>
  );
}
