import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dropdown, DropdownItem } from "flowbite-react";
import { FaEdit } from "react-icons/fa";
import { FaDeleteLeft } from "react-icons/fa6";
import { FiMoreHorizontal } from "react-icons/fi";
import { deleteComment, updateComment } from "../../Services/Comment.service";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import ModalComment from "../ModalComment/ModalComment";
import axios from "axios";
import { userDataContext } from "../../Context/UserDataContext";
import type { Post } from "../../PostType/Post.Type";

// export default function CommentDropdown({
//   postId,
//   commentId,
//   commentContent,
//   post,
//   commentCreatorId,
// }: {
//   postId: string;
//   commentId: string;
//   commentContent: string;
//   post: Post;
//   commentCreatorId: string;
// }) {
//   const { token } = useContext(AuthContext);
//   const { userData } = useContext(userDataContext);
//   const [openModal, setOpenModal] = useState<boolean>(false);
//   const query = useQueryClient();
//   const { mutate: updatecomment } = useMutation({
//     mutationKey: ["UpdateComment"],
//     mutationFn: (fd: FormData) => updateComment(token!, postId, commentId, fd),
//     onSuccess: (res) => {
//       toast.success(res.message);
//       query.invalidateQueries({ queryKey: ["commentPosts", postId] });
//       // query.invalidateQueries({ queryKey: ["commentReply"] });
//       query.invalidateQueries({ queryKey: ["posts"] });
//       query.invalidateQueries({ queryKey: ["UserPosts"] });
//     },
//     onError: (err) => {
//       if (axios.isAxiosError(err)) {
//         toast.error(err.response?.data.message);
//       }
//     },
//   });
//   const { mutate: deletecomment } = useMutation({
//     mutationKey: ["deleteComment"],
//     mutationFn: () => deleteComment(token!, postId, commentId),
//   });
//   const isCommentOwner = userData?._id === commentCreatorId;

//   const isPostOwner = userData?._id === post.user._id;
//   return (
//     <>
//       <Dropdown
//         className="rounded-2xl truncate"
//         label={<FiMoreHorizontal size={20} />}
//       >
//         {/* Edit: Only comment owner */}
//         {isCommentOwner && (
//           <DropdownItem
//             onClick={() => setOpenModal(true)}
//             className="text-blue-700 flex items-center gap-2 w-full rounded-3xl"
//           >
//             <FaEdit />
//             <span>Edit</span>
//           </DropdownItem>
//         )}

//         {/* Delete: Comment owner OR post owner */}
//         {(isCommentOwner || isPostOwner) && (
//           <DropdownItem
//             onClick={() => deletecomment()}
//             className="text-red-500 flex items-center gap-2 w-full rounded-3xl"
//           >
//             <FaDeleteLeft />
//             <span>Delete</span>
//           </DropdownItem>
//         )}
//       </Dropdown>

//       <ModalComment
//         onUpdate={updatecomment}
//         openModal={openModal}
//         setOpenModal={setOpenModal}
//         commentContent={commentContent}
//         key={commentId}
//       />
//     </>
//   );
// }
export default function CommentDropdown({
  postId,
  commentId,
  commentContent,
  commentCreatorId,
  post,
}: {
  postId: string;
  commentId: string;
  commentContent: string;
  commentCreatorId: string;
  post: Post;
}) {
  const { token } = useContext(AuthContext);
  const { userData } = useContext(userDataContext);

  const [openModal, setOpenModal] = useState<boolean>(false);

  const query = useQueryClient();

  // Permissions
  const isCommentOwner = userData?._id === commentCreatorId;

  const isPostOwner = userData?._id === post?.user._id;

  // Update Comment
  const { mutate: updatecomment } = useMutation({
    mutationKey: ["UpdateComment"],

    mutationFn: (fd: FormData) => updateComment(token!, postId, commentId, fd),

    onSuccess: (res) => {
      toast.success(res.message);

      query.invalidateQueries({
        queryKey: ["commentPosts", postId],
      });

      query.invalidateQueries({
        queryKey: ["posts"],
      });

      query.invalidateQueries({
        queryKey: ["UserPosts"],
      });

      setOpenModal(false);
    },

    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Update failed");
      }
    },
  });

  // Delete Comment
  const { mutate: deletecomment } = useMutation({
    mutationKey: ["deleteComment"],

    mutationFn: () => deleteComment(token!, postId, commentId),

    onSuccess: (res) => {
      toast.success(res.message);

      query.invalidateQueries({
        queryKey: ["commentPosts", postId],
      });

      query.invalidateQueries({
        queryKey: ["posts"],
      });

      query.invalidateQueries({
        queryKey: ["UserPosts"],
      });
    },

    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Delete failed");
      }
    },
  });

  return (
    <>
      <Dropdown
        className="rounded-2xl truncate bg-transparent text-gray-700 hover:bg-slate-200"
        label={<FiMoreHorizontal size={20} />}
      >
        {/* Edit: Comment Owner Only */}
        {isCommentOwner && (
          <DropdownItem
            onClick={() => setOpenModal(true)}
            className="text-blue-700 flex items-center gap-2 w-full rounded-3xl"
          >
            <FaEdit />
            <span>Edit</span>
          </DropdownItem>
        )}

        {/* Delete: Comment Owner OR Post Owner */}
        {(isCommentOwner || isPostOwner) && (
          <DropdownItem
            onClick={() => deletecomment()}
            className="text-red-500 flex items-center gap-2 w-full rounded-3xl"
          >
            <FaDeleteLeft />
            <span>Delete</span>
          </DropdownItem>
        )}
      </Dropdown>

      {/* Edit Comment Modal */}
      {isCommentOwner && (
        <ModalComment
          onUpdate={updatecomment}
          openModal={openModal}
          setOpenModal={setOpenModal}
          commentContent={commentContent}
          key={commentId}
        />
      )}
    </>
  );
}
