import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authService } from "../../services/authService";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "alex@example.com";
  const [error, setError] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [resendDisabled, setResendDisabled] = useState(false);
  const inputsRef = useRef([]);

  const formik = useFormik({
    initialValues: {
      otp: ["", "", "", ""],
    },
    validationSchema: Yup.object({
      otp: Yup.array()
        .of(Yup.string().matches(/^[0-9]$/, "Must be a digit"))
        .test(
          "full",
          "OTP must be 4 digits",
          (value) => value && value.join("").length === 4,
        ),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setError("");
      const code = values.otp.join("");
      try {
        await authService.verifyOtp({ email, otp: code });
        navigate("/login");
      } catch (err) {
        setError(err.message);
      }
      setSubmitting(false);
    },
  });

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...formik.values.otp];
      newOtp[index] = value;
      formik.setFieldValue("otp", newOtp);
      if (value && index < 3) inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !formik.values.otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    setError("");
    try {
      const data = await authService.resendOtp({ email });
      if (data.attemptsLeft !== undefined) setAttemptsLeft(data.attemptsLeft);
      else setAttemptsLeft(attemptsLeft - 1);
    } catch (err) {
      setError(err.message);
      if (err.message.includes("Too Many") || err.message.includes("1 hour"))
        setResendDisabled(true);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#020618] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-[460px] mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-2 bg-[#FFFFFF]/10 text-[#FFFFFF] text-xs px-3 py-1.5 rounded-full border border-[#FFFFFF]/10">
          🛡️ Identity Verification
        </div>

        <h1 className="text-[#FFFFFF] text-[32px] font-bold mt-4">
          Enter verification code
        </h1>
        <p className="text-[#FFFFFF]/60 text-sm mt-2 leading-5">
          We sent a 4-digit confirmation code to your email. Enter it below to
          verify your identity.
        </p>

        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="w-full bg-[#0F172BF2] border border-[#FFFFFF]/10 rounded-2xl p-6 mt-8"
        >
          <div className="flex items-center justify-between bg-[#FFFFFF]/5 border border-[#FFFFFF]/10 rounded-xl px-4 py-3">
            <span className="flex-1 min-w-0 truncate text-left text-[#FFFFFF] text-sm">
              ✉️ {email}
            </span>
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="shrink-0 ml-2 text-[#FFFFFF] text-sm underline"
            >
              Change
            </button>
          </div>

          <p className="text-[#FFFFFF] text-xs tracking-widest mt-6">
            4-DIGIT SECURITY CODE
          </p>

          <div className="flex justify-center gap-2.5 mt-4">
            {formik.values.otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onBlur={formik.handleBlur}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="flex-1 min-w-0 max-w-[52px] aspect-square bg-[#FFFFFF]/10 border border-[#FFFFFF]/10 rounded-lg text-[#FFFFFF] text-center text-xl outline-none"
              />
            ))}
          </div>

          {formik.touched.otp && formik.errors.otp && (
            <p className="text-red-400 text-sm mt-4">{formik.errors.otp}</p>
          )}
          {error && <p className="text-red-400 text-sm mt-4">{error}</p>}

          <div className="bg-[#FFFFFF]/5 rounded-xl py-3 mt-5">
            <p className="text-[#FFFFFF]/60 text-xs">
              Didn't get a code?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={resendDisabled}
                className="text-[#FFFFFF] underline disabled:opacity-50"
              >
                {resendDisabled
                  ? "Try again in 1 hour"
                  : `Resend (${attemptsLeft} left)`}
              </button>
            </p>
          </div>

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-[#FFFFFF] text-[#020618] font-medium py-3 rounded-xl mt-4"
          >
            {formik.isSubmitting ? "Loading..." : "Verify & Continue →"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="w-full text-[#FFFFFF]/70 text-sm mt-4"
          >
            ← Back to Request Code
          </button>
        </form>
      </div>
    </div>
  );
}
