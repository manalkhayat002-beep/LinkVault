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
    <div className="min-h-screen w-full bg-[#020618] flex justify-center overflow-y-auto">
      <div className="w-full max-w-[1520px] px-[24px] py-[40px] flex justify-center">
        <div className="w-full max-w-[560px] mx-auto">
          <div className="flex justify-center">
            <div className="flex items-center gap-2 bg-[#1E293B] border border-[#334155] text-[#93C5FD] text-[14px] font-semibold px-[16px] py-[6px] rounded-full">
              <FiStar /> Free Vault Account
            </div>
          </div>

          <h1 className="text-white text-[36px] font-extrabold text-center mt-[20px] leading-tight">
            Create your account
          </h1>
          <p className="text-[#94A3B8] text-[16px] text-center mt-[12px] leading-relaxed">
            Join LinkVault to store, tag, and organize all your essential
            bookmarks in one secure vault.
          </p>

          <div className="bg-[#0F172A] border border-[#1E293B] rounded-[20px] px-[28px] py-[28px] mt-[28px]">
            <form className="space-y-[18px]" onSubmit={formik.handleSubmit}>
              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">
                  FULL NAME
                </label>
                <div className="relative mt-[8px]">
                  <FiUser className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Sarah Connor"
                    className="w-full h-[52px] bg-[#1E293B] border border-[#334155] rounded-[12px] pl-[44px] text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]"
                  />
                </div>
                {formik.touched.name && formik.errors.name && (
                  <p className="text-red-400 text-[13px] mt-[6px]">
                    {formik.errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">
                  EMAIL ADDRESS
                </label>
                <div className="relative mt-[8px]">
                  <FiMail className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    name="email"
                    type="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="you@domain.com"
                    className="w-full h-[52px] bg-[#1E293B] border border-[#334155] rounded-[12px] pl-[44px] text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]"
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-400 text-[13px] mt-[6px]">
                    {formik.errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">
                  PASSWORD
                </label>
                <div className="relative mt-[8px]">
                  <FiLock className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    name="password"
                    type="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="At least 8 characters"
                    className="w-full h-[52px] bg-[#1E293B] border border-[#334155] rounded-[12px] pl-[44px] pr-[44px] text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]"
                  />
                  <FiEye className="absolute right-[14px] top-1/2 -translate-y-1/2 text-white cursor-pointer" />
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="text-red-400 text-[13px] mt-[6px]">
                    {formik.errors.password}
                  </p>
                )}
              </div>

              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">
                  CONFIRM PASSWORD
                </label>
                <div className="relative mt-[8px]">
                  <FiLock className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    name="confirmPassword"
                    type="password"
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Repeat your password"
                    className="w-full h-[52px] bg-[#1E293B] border border-[#334155] rounded-[12px] pl-[44px] pr-[44px] text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD]"
                  />
                  <FiEye className="absolute right-[14px] top-1/2 -translate-y-1/2 text-white cursor-pointer" />
                </div>
                {formik.touched.confirmPassword &&
                  formik.errors.confirmPassword && (
                    <p className="text-red-400 text-[13px] mt-[6px]">
                      {formik.errors.confirmPassword}
                    </p>
                  )}
              </div>

              <label className="flex items-start gap-2 text-[14px] text-[#CBD5E1] cursor-pointer">
                <input
                  type="checkbox"
                  className="w-[18px] h-[18px] mt-[2px] accent-white shrink-0"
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
                <p className="text-red-400 text-[14px] text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-[52px] bg-white text-black font-semibold rounded-[12px] flex items-center justify-center gap-2 hover:bg-[#E2E8F0]"
              >
                <FiUserPlus /> {loading ? "Loading..." : "Create Account"}
              </button>
            </form>

            <p className="text-center text-[#64748B] text-[13px] my-[22px] tracking-wide">
              OR SIGN UP WITH
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button className="h-[48px] bg-[#1E293B] rounded-[12px] text-white text-[14px] flex items-center justify-center gap-2">
                <FaGoogle className="text-[#EA4335]" /> Google
              </button>
              <button className="h-[48px] bg-[#1E293B] rounded-[12px] text-white text-[14px] flex items-center justify-center gap-2">
                <FaGithub /> GitHub
              </button>
            </div>

            <p className="text-center text-[#94A3B8] text-[14px] mt-[24px]">
              Already have an account?{" "}
              <Link to="/login" className="font-bold text-white">
                Sign In →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
