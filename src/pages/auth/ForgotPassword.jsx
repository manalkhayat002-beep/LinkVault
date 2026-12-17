import {
  FiMail,
  FiKey,
  FiSend,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authService } from "../../services/authService";

export default function ForgotPassword() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setError("");
      try {
        await authService.forgotPassword({ email: values.email });
        navigate("/reset-password", { state: { email: values.email } });
      } catch (err) {
        setError(err.message);
      }
      setSubmitting(false);
    },
  });

  return (
    <div className="min-h-screen w-full bg-[#020618] flex justify-center overflow-y-auto">
      <div className="w-full max-w-[1536px] px-[24px] py-[141px] flex justify-center">
        <div className="w-full max-w-[560px] mx-auto">
          <div className="flex justify-center">
            <div className="flex items-center gap-2 bg-[#1E293B] border border-[#334155] text-[#93C5FD] text-[14px] font-semibold px-[16px] py-[6px] rounded-full">
              <FiKey /> Password Recovery
            </div>
          </div>

          <h1 className="text-white text-[36px] font-extrabold text-center mt-[20px] leading-tight">
            Reset your password
          </h1>
          <p className="text-[#94A3B8] text-[16px] text-center mt-[12px] leading-relaxed">
            Forgot your password? Enter your email address and we will send you
            a 4-digit verification code to reset it.
          </p>

          <div className="bg-[#0F172A] border border-[#1E293B] rounded-[20px] px-[28px] py-[28px] mt-[28px]">
            <form
              onSubmit={formik.handleSubmit}
              noValidate
              className="space-y-[18px]"
            >
              <div>
                <label className="text-white text-[13px] font-bold tracking-wide">
                  REGISTERED EMAIL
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
                    className={`w-full h-[52px] bg-[#1E293B] border rounded-[12px] pl-[44px] text-white placeholder:text-[#94A3B8] outline-none focus:border-[#93C5FD] ${
                      formik.touched.email && formik.errors.email
                        ? "border-red-500"
                        : "border-[#334155]"
                    }`}
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-400 text-xs mt-1">
                    {formik.errors.email}
                  </p>
                )}
              </div>

              {error && (
                <p className="text-red-400 text-[14px] text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="w-full h-[52px] bg-white text-black font-semibold rounded-[12px] flex items-center justify-center gap-2 hover:bg-[#E2E8F0]"
              >
                <FiSend />{" "}
                {formik.isSubmitting ? "Loading..." : "Send Verification Code"}{" "}
                <FiArrowRight />
              </button>
            </form>

            <Link
              to="/login"
              className="flex items-center justify-center gap-1 text-[#94A3B8] text-[13px] mt-[20px] hover:text-white"
            >
              <FiArrowLeft /> Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
