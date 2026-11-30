import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 5) inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.join("").length === 6) {
      navigate("/reset-password");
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
          We sent a 6-digit confirmation code to your email. Enter it below to verify your identity.
        </p>

        <div className="w-full bg-[#0F172BF2] border border-[#FFFFFF]/10 rounded-2xl p-6 mt-8">
          <div className="flex items-center justify-between bg-[#FFFFFF]/5 border border-[#FFFFFF]/10 rounded-xl px-4 py-3">
            <span className="flex 1 min-w-0 truncate text-left text-[#FFFFFF] text-sm">✉️ alex@example.com</span>
            <button onClick={() => navigate("/forgot-password")} className="shrunk-0 ml-2 text-[#FFFFFF] text-sm underline">
              Change
            </button>
          </div>

          <p className="text-[#FFFFFF] text-xs tracking-widest mt-6">
            6-DIGIT SECURITY CODE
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

          <div className="bg-[#FFFFFF]/5 rounded-xl py-3 mt-5">
            <p className="text-[#FFFFFF]/60 text-xs">
              Didn't get a code? <span className="text-[#FFFFFF]">Resend in 00:36</span>
            </p>
          </div>

          <button
            onClick={handleVerify}
            className="w-full bg-[#FFFFFF] text-[#020618] font-medium py-3 rounded-xl mt-4"
          >
            Verify & Continue →
          </button>

          <button
            onClick={() => navigate("/forgot-password")}
            className="w-full text-[#FFFFFF]/70 text-sm mt-4"
          >
            ← Back to Request Code
          </button>
        </div>
      </div>
    </div>
  );
}