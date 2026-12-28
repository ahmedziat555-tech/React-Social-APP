import * as zod from "zod";

export const changePasswordSchema = zod
  .object({
    password: zod
      .string()
      .nonempty("Pasword Is Required")
      .min(2, "Password must be at least 2 charcters"),
    newPassword: zod
      .string()
      .nonempty("New Password is Required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "At least 8 characters with an uppercase letter, a lowercase letter, a number and one of @$!%*?&",
      ),
    confirmNewpassword: zod.string().nonempty("Please Confirm New Password "),
  })
  .refine((val) => val.newPassword === val.confirmNewpassword, {
    error: "Password Do not Match",
    path: ["confirmNewpassword"],
  });
export type ChangePasswordType = zod.infer<typeof changePasswordSchema>;
