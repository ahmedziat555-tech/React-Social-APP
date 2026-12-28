import { useMutation } from "@tanstack/react-query";
import { Button, Card, Checkbox, Label, TextInput } from "flowbite-react";
import { FaKey } from "react-icons/fa6";
import { changePassword } from "../../Services/UserInfo.service";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { changePasswordSchema, type ChangePasswordType } from "./PaswordSchema";

export default function ChangePassword() {
  const { token } = useContext(AuthContext);

  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordType>({
    resolver: zodResolver(changePasswordSchema),
  });

  // Mutation
  const { mutate, isPending } = useMutation({
    mutationKey: ["changePassword"],

    mutationFn: (values: ChangePasswordType) =>
      changePassword(token!, values.password, values.newPassword),

    onSuccess: (res) => {
      toast.success(res.message);
      reset();
    },

    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Something went wrong");
      }
    },
  });

  // Submit
  function submitForm(values: ChangePasswordType) {
    mutate(values);
  }

  return (
    <Card className="max-w-lg mx-auto mt-8">
      <form onSubmit={handleSubmit(submitForm)} className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 rounded-full p-2.5 text-blue-500">
            <FaKey />
          </div>

          <div className="mb-2">
            <p className="text-3xl font-bold">Change Password</p>
            <p className="text-slate-400 text-sm">
              Keep your account secure by using a strong password.
            </p>
          </div>
        </div>

        {/* Current Password */}
        <div>
          <Label htmlFor="password">Current password</Label>

          <TextInput
            {...register("password")}
            id="password"
            type="password"
            placeholder="Enter current password"
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* New Password */}
        <div>
          <Label htmlFor="newPassword">New password</Label>

          <TextInput
            {...register("newPassword")}
            id="newPassword"
            type="password"
            placeholder="Enter new password"
          />

          {errors.newPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.newPassword.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <Label htmlFor="confirmPassword">Confirm new password</Label>

          <TextInput
            {...register("confirmNewpassword")}
            id="confirmPassword"
            type="password"
            placeholder="Confirm new password"
          />

          {errors.confirmNewpassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmNewpassword.message}
            </p>
          )}
        </div>
        {/* Chekbox */}
        <div className="flex items-center gap-2">
          <Checkbox id="remember" />
          <Label htmlFor="remember">Remember me</Label>
        </div>
        {/* Submit */}
        <Button type="submit" disabled={isPending}>
          {isPending ? "Updating..." : "Update Password"}
        </Button>
      </form>
    </Card>
  );
}
