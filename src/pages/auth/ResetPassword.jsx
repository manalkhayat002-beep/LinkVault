import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { FiKey, FiLock, FiEye, FiEyeOff, FiMail, FiShield } from "react-icons/fi";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authService } from "../../services/authService";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";
  const otp = location.state?.otp || "";
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      newPassword: Yup.string()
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
        .oneOf([Yup.ref("newPassword")], "Passwords don't match")
        .required("Confirm your password"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setError("");
      try {
        await authService.resetPassword({
          email,
          otp,
          newPassword: values.newPassword,
          confirmNewPassword: values.confirmPassword,
        });
        navigate("/login");
      } catch (err) {
        setError(err.message);
      }
      setSubmitting(false);
    },
  });

  return (
    <div className="fixed inset-0 bg-[#020618] flex flex-col items-center justify-center px-6 overflow-hidden text-white">
      <span className="bg-[#0F172A] border border-[#334155] px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
        <FiKey className="text-[#60A5FA]" />
        Security Verification
      </span>

      <h1 className="text-[36px] leading-[1.1] font-extrabold mt-5 mb-3 text-center">
        Reset Your Password
      </h1>

      <p className="text-[#94A3B8] text-[15px] text-center max-w-[480px] leading-relaxed">
        Enter your 4-digit OTP code and choose a new secure password for your
        vault.
      </p>

      <form
        onSubmit={formik.handleSubmit}
        noValidate
        className="w-full max-w-[560px] bg-[#0F172A] border border-[#334155] rounded-[20px] px-[28px] py-[28px] mt-7"
      >
        <div className="flex items-center justify-between bg-[#1E293B] border border-[#334155] rounded-[12px] px-4 py-3.5">
          <span className="flex items-center gap-2 min-w-0">
            <FiMail className="text-[#60A5FA] shrink-0" />
            <span className="truncate text-sm">{email}</span>
          </span>
          <span className="flex items-center gap-1.5 text-green-400 text-sm font-medium shrink-0 ml-2">
            <FiShield />
            Verified Email
          </span>
        </div>

        <p className="text-[13px] font-bold tracking-wide mt-6 mb-2">
          NEW PASSWORD
        </p>
        <div className="flex items-center bg-[#1E293B] border border-[#334155] rounded-[12px] px-4 py-3.5">
          <FiLock className="w-5 h-5 text-[#94A3B8] mr-2 shrink-0" />
          <input
            name="newPassword"
            type={showNew ? "text" : "password"}
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="At least 8 characters"
            className="bg-transparent outline-none w-full text-white placeholder:text-[#64748B]"
          />
          <span onClick={() => setShowNew(!showNew)} className="cursor-pointer">
            {showNew ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>
        {formik.touched.newPassword && formik.errors.newPassword && (
          <p className="text-red-400 text-xs mt-1">
            {formik.errors.newPassword}
          </p>
        )}

        <p className="text-[13px] font-bold tracking-wide mt-5 mb-2">
          CONFIRM NEW PASSWORD
        </p>
        <div className="flex items-center bg-[#1E293B] border border-[#334155] rounded-[12px] px-4 py-3.5">
          <FiLock className="w-5 h-5 text-[#94A3B8] mr-2 shrink-0" />
          <input
            name="confirmPassword"
            type={showConfirm ? "text" : "password"}
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Repeat your new password"
            className="bg-transparent outline-none w-full text-white placeholder:text-[#64748B]"
          />
          <span
            onClick={() => setShowConfirm(!showConfirm)}
            className="cursor-pointer"
          >
            {showConfirm ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>
        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
          <p className="text-red-400 text-xs mt-1">
            {formik.errors.confirmPassword}
          </p>
        )}

        {error && (
          <p className="text-red-400 text-sm text-center mt-4">{error}</p>
        )}

        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="w-full py-3.5 rounded-[12px] bg-white text-[#020618] font-semibold cursor-pointer mt-6 flex items-center justify-center gap-2"
        >
          <FiKey />
          {formik.isSubmitting ? "Loading..." : "Reset Password"}
        </button>

        <p className="text-sm mt-5 text-center text-[#94A3B8]">
          Remember your credentials?{" "}
          <Link to="/login" className="font-bold text-white">
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
}