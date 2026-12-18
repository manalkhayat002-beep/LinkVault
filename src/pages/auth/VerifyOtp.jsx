import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { authService } from "../../services/authService";
import { FiShield, FiMail, FiCheckCircle } from "react-icons/fi";
export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email =
    location.state?.email?.email || location.state?.email || "alex@example.com";
  const mode = location.state?.mode;
  const [error, setError] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);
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
        if (mode === "reset") {
          navigate("/reset-password", { state: { email, otp: code } });
        } else {
          await authService.verifyOtp({ email, otp: code });
          navigate("/login");
        }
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
    setSeconds(60);
    try {
      if (mode === "reset") {
        await authService.forgotPassword({ email });
        setAttemptsLeft(attemptsLeft - 1);
      } else {
        const data = await authService.resendOtp({ email });
        if (data.attemptsLeft !== undefined) setAttemptsLeft(data.attemptsLeft);
        else setAttemptsLeft(attemptsLeft - 1);
      }
    } catch (err) {
      setError(err.message);
      if (err.message.includes("Too Many") || err.message.includes("1 hour"))
        setResendDisabled(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#020618] flex items-center justify-center px-6 overflow-hidden">
      <div className="w-full max-w-[520px] mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-2 bg-[#0F172A] text-white text-xs px-3 py-1.5 rounded-full border border-[#334155]">
          <FiShield /> Identity Verification
        </div>

        <h1 className="text-white text-[32px] font-bold mt-4">
          Enter verification code
        </h1>
        <p className="text-[#94A3B8] text-sm mt-2 leading-5">
          We sent a 4-digit confirmation code to your email. Enter it below to
          verify your identity.
        </p>

        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="w-full bg-[#0F172A] border border-[#334155] rounded-[12px] px-[24px] py-[24px] mt-6"
        >
          <div className="flex items-center justify-between bg-[#1E293B] border border-[#334155] rounded-[8px] px-3 py-3">
            <span className="flex items-center gap-2 flex-1 min-w-0 truncate text-left text-white text-sm">
              <FiMail />
              {email}
            </span>
            <button
              type="button"
              onClick={() =>
                navigate(mode === "reset" ? "/forgot-password" : "/signup")
              }
              className="shrink-0 ml-2 text-[#60A5FA] text-sm underline"
            >
              Change
            </button>
          </div>

          <p className="text-white text-xs font-bold tracking-widest mt-6">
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
                className="flex-1 min-w-0 max-w-[52px] aspect-square bg-[#1E293B] border border-[#334155] rounded-[8px] text-white text-center text-xl outline-none"
              />
            ))}
          </div>

          {formik.touched.otp && formik.errors.otp && (
            <p className="text-red-400 text-sm mt-4">{formik.errors.otp}</p>
          )}
          {error && <p className="text-red-400 text-sm mt-4">{error}</p>}

          <div className="bg-[#1E293B] border border-[#334155] rounded-[8px] py-3 mt-5">
            <p className="text-[#94A3B8] text-xs">
              Didn't get a code?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={resendDisabled || seconds > 0}
                className="text-[#60A5FA] underline disabled:opacity-50"
              >
                {resendDisabled
                  ? "Try again in 1 hour"
                  : seconds > 0
                    ? `Resend in 00:${String(seconds).padStart(2, "0")}`
                    : "Resend"}
              </button>
            </p>
          </div>

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-white text-[#020618] font-semibold py-3 rounded-[8px] mt-4"
          >
            {formik.isSubmitting ? (
              "Verifying..."
            ) : (
              <>
                <FiCheckCircle className="inline mr-2 -mt-1" />
                Verify & Continue -&gt;
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="w-full text-[#94A3B8] text-sm mt-4"
          >
            ← Back to Request Code
          </button>
        </form>
      </div>
    </div>
  );
}
