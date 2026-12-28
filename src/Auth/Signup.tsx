import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { ColorRing } from "react-loader-spinner";
import { NavLink } from "react-router";
import {
  FaRegUser,
  FaAt,
  FaRegEnvelope,
  FaUserFriends,
  FaRegCalendarAlt,
  FaKey,
} from "react-icons/fa";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { signUp } from "../Services/Auth.service";

const inputClass =
  "bg-slate-50 border border-slate-200 w-full h-14 rounded-2xl pl-12 pr-4 focus:outline-none focus:border-blue-800";
const iconClass =
  "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none";
const errorClass = "text-red-800 bg-red-200 rounded-2xl p-2 mt-1";
const buttonClass =
  "bg-[#002b8f] hover:bg-blue-950 disabled:opacity-60 text-white text-lg font-bold w-full h-14 rounded-2xl text-center";

const stats = [
  { value: "2012", label: "Founded" },
  { value: "40K+", label: "Graduates" },
  { value: "50+", label: "Partner Companies" },
  { value: "5", label: "Branches" },
  { value: "20", label: "Diplomas Available" },
];

const RegisterSchema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is Required")
      .min(3, "Minimum 3 characters")
      .max(18, "Maximum 18 characters"),
    username: zod
      .string()
      .nonempty("Username is Required")
      .min(3, "Minimum 3 characters")
      .max(18, "Maximum 18 characters"),
    email: zod
      .string()
      .nonempty("Email is Required")
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Email Invalid",
      ),
    gender: zod.string().nonempty("Gender is Required"),
    dateOfBirth: zod
      .string()
      .nonempty("Date is Required")
      .refine((date) => {
        const selectedDate = new Date(date);
        const now = new Date();
        const min = new Date("1960-01-01");
        return selectedDate <= now && selectedDate >= min;
      }, "Date Invalid"),
    password: zod
      .string()
      .nonempty("Password is Required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "At least 8 characters with an uppercase letter, a lowercase letter, a number and one of @$!%*?&",
      ),
    rePassword: zod.string().nonempty("Please Confirm Password"),
  })
  .refine((data) => data.password === data.rePassword, {
    error: "Password do not Match",
    path: ["rePassword"],
  });

type RegisterValues = zod.infer<typeof RegisterSchema>;

export default function Signup() {
  const [loading, setLoading] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(RegisterSchema),
  });

  const { submitForm } = useAuth(signUp, "/auth/login");

  return (
    <div
      className="bg-[#eff1f6] min-h-screen"
      style={{ fontFamily: "'Titillium Web', sans-serif" }}
    >
      <div className="container mx-auto flex flex-col lg:flex-row justify-around items-center gap-10 min-h-screen p-6">
        {/* Left side */}
        <div className="flex flex-col gap-5 w-full lg:w-1/2">
          <h1 className="text-6xl font-extrabold text-[#002b8f]">
            Route Posts
          </h1>
          <p className="text-2xl text-slate-800">
            Connect with friends and the world around you on Route Posts.
          </p>

          <div className="bg-white/70 border border-indigo-100 rounded-3xl shadow-md p-6 flex flex-col gap-3">
            <h5 className="text-[#002b8f] font-bold uppercase tracking-[0.2em] text-sm">
              About Route Academy
            </h5>
            <h4 className="text-xl font-bold text-slate-900">
              Egypt's Leading IT Training Center Since 2012
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Route Academy is the premier IT training center in Egypt,
              established in 2012. We specialize in delivering high-quality
              training courses in programming, web development, and application
              development. We've identified the unique challenges people may
              face when learning new technology and made efforts to provide
              strategies to overcome them.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="border border-indigo-100 bg-blue-50/60 rounded-2xl px-4 py-3 flex flex-col"
                >
                  <span className="text-[#002b8f] font-bold text-xl">
                    {item.value}
                  </span>
                  <span className="text-slate-600 font-semibold text-xs uppercase tracking-wide">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="w-full max-w-lg lg:w-1/2 p-3">
          <div className="bg-white rounded-3xl p-7">
            {/* Tabs */}
            <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-8">
              <NavLink
                to="/auth/login"
                className={({ isActive }) =>
                  `flex-1 h-11 rounded-xl font-bold flex items-center justify-center ${
                    isActive
                      ? "bg-white text-[#002b8f] shadow"
                      : "text-slate-600"
                  }`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/auth/signup"
                className={({ isActive }) =>
                  `flex-1 h-11 rounded-xl font-bold flex items-center justify-center ${
                    isActive
                      ? "bg-white text-[#002b8f] shadow"
                      : "text-slate-600"
                  }`
                }
              >
                Register
              </NavLink>
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              Create a new account
            </h2>
            <p className="text-slate-500 mt-1 mb-6">It is quick and easy.</p>

            <form
              onSubmit={handleSubmit(submitForm)}
              noValidate
              className="flex flex-col gap-4"
            >
              {/* Name */}
              <div>
                <div className="relative">
                  <FaRegUser className={iconClass} />
                  <input
                    {...register("name")}
                    type="text"
                    className={inputClass}
                    placeholder="Full name"
                    id="name"
                  />
                </div>
                {errors.name && (
                  <p className={errorClass}>{errors.name.message}</p>
                )}
              </div>

              {/* Username */}
              <div>
                <div className="relative">
                  <FaAt className={iconClass} />
                  <input
                    {...register("username")}
                    type="text"
                    className={inputClass}
                    placeholder="Username"
                    id="username"
                  />
                </div>
                {errors.username && (
                  <p className={errorClass}>{errors.username.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <div className="relative">
                  <FaRegEnvelope className={iconClass} />
                  <input
                    {...register("email")}
                    type="email"
                    className={inputClass}
                    placeholder="Email address"
                    id="email"
                  />
                </div>
                {errors.email && (
                  <p className={errorClass}>{errors.email.message}</p>
                )}
              </div>

              {/* Gender */}
              <div>
                <div className="relative">
                  <FaUserFriends className={iconClass} />
                  <select
                    {...register("gender")}
                    id="gender"
                    className={inputClass}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                {errors.gender && (
                  <p className={errorClass}>{errors.gender.message}</p>
                )}
              </div>

              {/* Date of birth */}
              <div>
                <div className="relative">
                  <FaRegCalendarAlt className={iconClass} />
                  <input
                    {...register("dateOfBirth")}
                    type="date"
                    className={inputClass}
                    id="dateOfBirth"
                  />
                </div>
                {errors.dateOfBirth && (
                  <p className={errorClass}>{errors.dateOfBirth.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="relative">
                  <FaKey className={iconClass} />
                  <input
                    {...register("password")}
                    type="password"
                    className={inputClass}
                    placeholder="Password"
                    id="password"
                  />
                </div>
                {errors.password && (
                  <p className={errorClass}>{errors.password.message}</p>
                )}
              </div>

              {/* Confirm password */}
              <div>
                <div className="relative">
                  <FaKey className={iconClass} />
                  <input
                    {...register("rePassword")}
                    type="password"
                    className={inputClass}
                    placeholder="Confirm password"
                    id="rePassword"
                  />
                </div>
                {errors.rePassword && (
                  <p className={errorClass}>{errors.rePassword.message}</p>
                )}
              </div>
              {loading ? (
                <ColorRing
                  visible={true}
                  height="80"
                  width="80"
                  ariaLabel="color-ring-loading"
                  wrapperStyle={{}}
                  wrapperClass="color-ring-wrapper"
                  colors={[
                    "#e15b64",
                    "#f47e60",
                    "#f8b26a",
                    "#abbd81",
                    "#849b87",
                  ]}
                />
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={buttonClass}
                >
                  {isSubmitting ? "Creating..." : "Create New Account"}
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
