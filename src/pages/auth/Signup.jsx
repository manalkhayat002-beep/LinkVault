import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiUserPlus,
  FiStar,
} from "react-icons/fi";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";

export default function Signup() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .matches(/[A-Z]/, "Password must have 1 uppercase letter")
        .matches(/[a-z]/, "Password must have 1 lowercase letter")
        .matches(/[0-9]/, "Password must have 1 number")
        .matches(
          /[@$!%*?&]/,
          "Password must have 1 special character (@$!%*?&)",
        )
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Confirm your password"),
    }),
    onSubmit: async (values) => {
      setError("");
      setLoading(true);
      try {
        await authService.signup(values);
        navigate("/verify-otp", { state: { email: values.email } });
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    },
  });

  return (
    <div className="fixed inset-0 bg-[#020618] flex items-center justify-center px-6 py-6">
      <div className="w-full max-w-[520px] mx-auto">
        <div className="flex justify-center">
          <div className="flex items-center gap-2 bg-[#0F172A] border border-[#334155] text-white text-xs px-3 py-1.5 rounded-full">
            <FiStar className="text-[#60A5FA]" /> Free Vault Account
          </div>
        </div>

        <h1 className="text-white text-[32px] font-bold text-center mt-4 leading-tight">
          Create your account
        </h1>
        <p className="text-[#94A3B8] text-sm text-center mt-2 leading-5">
          Join LinkVault to store, tag, and organize all your essential
          bookmarks in one secure vault.
        </p>

        <div className="bg-[#0F172A] border border-[#334155] rounded-[12px] px-[24px] py-[24px] mt-6">
          <form className="space-y-3" onSubmit={formik.handleSubmit}>
            <div>
              <label className="text-white text-xs font-bold">FULL NAME</label>
              <div className="relative mt-1.5">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Sarah Connor"
                  className="w-full py-2.5 bg-[#1E293B] border border-[#334155] rounded-[8px] pl-10 pr-3 text-white placeholder:text-[#64748B] outline-none focus:border-[#60A5FA]"
                />
              </div>
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-400 text-xs mt-1">
                  {formik.errors.name}
                </p>
              )}
            </div>

            <div>
              <label className="text-white text-xs font-bold">
                EMAIL ADDRESS
              </label>
              <div className="relative mt-1.5">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  name="email"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="you@domain.com"
                  className="w-full py-2.5 bg-[#1E293B] border border-[#334155] rounded-[8px] pl-10 pr-3 text-white placeholder:text-[#64748B] outline-none focus:border-[#60A5FA]"
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-400 text-xs mt-1">
                  {formik.errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="text-white text-xs font-bold">PASSWORD</label>
              <div className="relative mt-1.5">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  name="password"
                  type="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="At least 8 characters"
                  className="w-full py-2.5 bg-[#1E293B] border border-[#334155] rounded-[8px] pl-10 pr-10 text-white placeholder:text-[#64748B] outline-none focus:border-[#60A5FA]"
                />
                <FiEye className="absolute right-3 top-1/2 -translate-y-1/2 text-white cursor-pointer" />
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-400 text-xs mt-1">
                  {formik.errors.password}
                </p>
              )}
            </div>

            <div>
              <label className="text-white text-xs font-bold">
                CONFIRM PASSWORD
              </label>
              <div className="relative mt-1.5">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  name="confirmPassword"
                  type="password"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Repeat your password"
                  className="w-full py-2.5 bg-[#1E293B] border border-[#334155] rounded-[8px] pl-10 pr-10 text-white placeholder:text-[#64748B] outline-none focus:border-[#60A5FA]"
                />
                <FiEye className="absolute right-3 top-1/2 -translate-y-1/2 text-white cursor-pointer" />
              </div>
              {formik.touched.confirmPassword &&
                formik.errors.confirmPassword && (
                  <p className="text-red-400 text-xs mt-1">
                    {formik.errors.confirmPassword}
                  </p>
                )}
            </div>

            <label className="flex items-start gap-2 text-sm text-[#94A3B8] cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 mt-0.5 accent-white shrink-0"
              />
              <span>
                I agree to LinkVault's{" "}
                <span className="text-white underline font-medium">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-white underline font-medium">
                  Privacy Policy.
                </span>
              </span>
            </label>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-white text-[#020618] font-semibold rounded-[8px] flex items-center justify-center gap-2"
            >
              <FiUserPlus /> {loading ? "Loading..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-[#64748B] text-xs my-4 tracking-wide">
            OR SIGN UP WITH
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button className="py-2.5 bg-[#1E293B] border border-[#334155] rounded-[8px] text-white text-sm flex items-center justify-center gap-2">
              <FaGoogle className="text-[#EA4335]" /> Google
            </button>
            <button className="py-2.5 bg-[#1E293B] border border-[#334155] rounded-[8px] text-white text-sm flex items-center justify-center gap-2">
              <FaGithub /> GitHub
            </button>
          </div>

          <p className="text-center text-[#94A3B8] text-sm mt-4">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-white">
              Sign In →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}