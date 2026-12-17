import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiShield, FiLock, FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authService } from "../../services/authService";

export default function Otp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  const formik = useFormik({
    initialValues: {
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      otp: Yup.string()
        .matches(/^[0-9]{4}$/, "OTP must be 4 digits")
        .required("OTP is required"),
      newPassword: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .matches(/[A-Z]/, "Password must have 1 uppercase letter")
        .matches(/[a-z]/, "Password must have 1 lowercase letter")
        .matches(/[0-9]/, "Password must have 1 number")
        .matches(/[@$!%*?&]/, "Password must have 1 special character (@$!%*?&)")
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
          otp: values.otp,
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
    <div className="max-w-[1536px] mx-auto px-6 pt-[60.86px] pb-[60.88px] bg-[#020618] min-h-screen flex flex-col items-center text-white">
      <span className="bg-[#020618]/30 border border-[#3b82f6] px-6 py-2.5 rounded-full text-[17px] font-semibold flex items-center gap-2.5">
        <FiShield className="w-[22px] h-[22px] text-[#60a5fa]" />
        Create New Password
      </span>

      <h1 className="text-[48px] md:text-[56px] leading-[1.1] font-extrabold tracking-tight mt-6 mb-3 text-center">
        Reset your password
      </h1>

      <p className="text-[#cbd5e1] text-[17px] text-center max-w-[600px]">
        Enter the code sent to {email} and your new password below.
      </p>

      <form onSubmit={formik.handleSubmit} noValidate className="w-[480px] max-w-full bg-[#0a1030] border border-[#1e3a8a] rounded-xl p-6 mt-6">
        <p className="text-[11px] tracking-[1.5px] text-[#cbd5e1] mb-3">OTP CODE</p>
        <div className="flex items-center bg-[#13204a] px-4 py-3.5 rounded-[10px]">
          <FiLock className="w-5 h-5 text-[#60a5fa] mr-2" />
          <input name="otp" value={formik.values.otp} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="4-digit code" maxLength={4} className="bg-transparent outline-none w-full text-white placeholder:text-[#94a3b8]" />
        </div>
        {formik.touched.otp && formik.errors.otp && (
          <p className="text-red-400 text-xs mt-1">{formik.errors.otp}</p>
        )}

        <p className="text-[11px] tracking-[1.5px] text-[#cbd5e1] mt-5 mb-3">NEW PASSWORD</p>
        <div className="flex items-center bg-[#13204a] px-4 py-3.5 rounded-[10px]">
          <FiLock className="w-5 h-5 text-[#60a5fa] mr-2" />
          <input name="newPassword" type={showNew ? "text" : "password"} value={formik.values.newPassword} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Enter new password" className="bg-transparent outline-none w-full text-white placeholder:text-[#94a3b8]" />
          <span onClick={() => setShowNew(!showNew)} className="cursor-pointer">
            {showNew ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>
        {formik.touched.newPassword && formik.errors.newPassword && (
          <p className="text-red-400 text-xs mt-1">{formik.errors.newPassword}</p>
        )}

        <p className="text-[11px] tracking-[1.5px] text-[#cbd5e1] mt-5 mb-3">CONFIRM NEW PASSWORD</p>
        <div className="flex items-center bg-[#13204a] px-4 py-3.5 rounded-[10px]">
          <FiLock className="w-5 h-5 text-[#60a5fa] mr-2" />
          <input name="confirmPassword" type={showConfirm ? "text" : "password"} value={formik.values.confirmPassword} onChange={formik.handleChange} onBlur={formik.handleBlur} placeholder="Confirm new password" className="bg-transparent outline-none w-full text-white placeholder:text-[#94a3b8]" />
          <span onClick={() => setShowConfirm(!showConfirm)} className="cursor-pointer">
            {showConfirm ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>
        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
          <p className="text-red-400 text-xs mt-1">{formik.errors.confirmPassword}</p>
        )}

        {error && <p className="text-red-400 text-[14px] text-center mt-4">{error}</p>}

        <button type="submit" disabled={formik.isSubmitting} className="w-full py-3.5 rounded-[10px] bg-white text-[#020618] font-bold text-[15px] cursor-pointer mt-6">
          {formik.isSubmitting ? "Loading..." : "Reset Password"}
        </button>

        <p onClick={() => navigate("/forgot-password")} className="text-[13px] mt-4 cursor-pointer text-center text-[#cbd5e1] flex items-center justify-center gap-1.5">
          <FiArrowLeft className="w-4 h-4" />
          Back to Request Code
        </p>
      </form>
    </div>
  );
}