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
        navigate("/verify-otp", { state: { email: values, mode: "reset" } });
      } catch (err) {
        setError(err.message);
      }
      setSubmitting(false);
    },
  });

  return (
    <div className="fixed inset-0 bg-[#020618] flex items-center justify-center px-6 py-6">
      <div className="w-full max-w-[520px] mx-auto">
        <div className="flex justify-center">
          <div className="flex items-center gap-2 bg-[#0F172A] border border-[#334155] text-white text-xs px-3 py-1.5 rounded-full">
            <FiKey className="text-[#60A5FA]" /> Password Recovery
          </div>
        </div>

        <h1 className="text-white text-[32px] font-bold text-center mt-4 leading-tight">
          Reset your password
        </h1>
        <p className="text-[#94A3B8] text-sm text-center mt-2 leading-5">
          Forgot your password? Enter your email address and we will send you a
          4-digit verification code to reset it.
        </p>

        <div className="bg-[#0F172A] border border-[#334155] rounded-[12px] px-[24px] py-[24px] mt-6">
          <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
            <div>
              <label className="text-white text-xs font-bold">
                REGISTERED EMAIL
              </label>
              <div className="relative mt-2">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  name="email"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="you@domain.com"
                  className={`w-full py-3 bg-[#1E293B] border rounded-[8px] pl-10 pr-3 text-white placeholder:text-[#64748B] outline-none focus:border-[#60A5FA] ${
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
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full py-3 bg-white text-[#020618] font-semibold rounded-[8px] flex items-center justify-center gap-2"
            >
              <FiSend />{" "}
              {formik.isSubmitting ? "Loading..." : "Send Verification Code"}{" "}
              <FiArrowRight />
            </button>
          </form>

          <Link
            to="/login"
            className="flex items-center justify-center gap-1 text-[#94A3B8] text-[13px] mt-4 hover:text-white"
          >
            <FiArrowLeft /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
