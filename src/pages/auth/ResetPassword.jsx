import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { authService } from "../../services/authService";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "alex@example.com";
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [resendDisabled, setResendDisabled] = useState(false);
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 3) inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    setError("");
    const code = otp.join("");
    if (code.length !== 4) return setError("OTP must be 4 digits");
    setLoading(true);
    try {
      await authService.verifyOtp({ email, otp: code });
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleResend = async () => {
    setError("");
    try {
      const data = await authService.resendOtp({ email });
      if (data.attemptsLeft !== undefined) setAttemptsLeft(data.attemptsLeft);
      else setAttemptsLeft(attemptsLeft - 1);
    } catch (err) {
      setError(err.message);
      if (err.message.includes("Too Many") || err.message.includes("1 hour")) setResendDisabled(true);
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
          We sent a 4-digit confirmation code to your email. Enter it below to verify your identity.
        </p>

        <div className="w-full bg-[#0F172BF2] border border-[#FFFFFF]/10 rounded-2xl p-6 mt-8">
          <div className="flex items-center justify-between bg-[#FFFFFF]/5 border border-[#FFFFFF]/10 rounded-xl px-4 py-3">
            <span className="flex 1 min-w-0 truncate text-left text-[#FFFFFF] text-sm">✉️ {email}</span>
            <button onClick={() => navigate("/signup")} className="shrunk-0 ml-2 text-[#FFFFFF] text-sm underline">
              Change
            </button>
          </div>

          <p className="text-[#FFFFFF] text-xs tracking-widest mt-6">
            4-DIGIT SECURITY CODE
          </p>

          <div className="flex justify-center gap-2.5 mt-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="flex-1 min-w-0 max-w-[52px] aspect-square bg-[#FFFFFF]/10 border border-[#FFFFFF]/10 rounded-lg text-[#FFFFFF] text-center text-xl outline-none"
              />
            ))}
          </div>

          {error && <p className="text-red-400 text-sm mt-4">{error}</p>}

          <div className="bg-[#FFFFFF]/5 rounded-xl py-3 mt-5">
            <p className="text-[#FFFFFF]/60 text-xs">
              Didn't get a code?{" "}
              <button onClick={handleResend} disabled={resendDisabled} className="text-[#FFFFFF] underline disabled:opacity-50">
                {resendDisabled ? "Try again in 1 hour" : `Resend (${attemptsLeft} left)`}
              </button>
            </p>
          </div>

          <button onClick={handleVerify} disabled={loading} className="w-full bg-[#FFFFFF] text-[#020618] font-medium py-3 rounded-xl mt-4">
            {loading ? "Loading..." : "Verify & Continue →"}
          </button>

          <button onClick={() => navigate("/forgot-password")} className="w-full text-[#FFFFFF]/70 text-sm mt-4">
            ← Back to Request Code
          </button>
        </div>
      </div>
    </div>
  );
}