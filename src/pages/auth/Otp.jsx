import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiShield, FiLock, FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";

export default function Otp() {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleReset = () => {
    if (!newPassword || newPassword !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    navigate("/login");
  };

  return (
    <div className="max-w-[1536px] mx-auto px-6 pt-[60.86px] pb-[60.88px] bg-[#020618] min-h-screen flex flex-col items-center text-white">
      
      <span className="bg-[#1d4ed8]/30 border border-[#3b82f6] px-6 py-2.5 rounded-full text-[17px] font-semibold flex items-center gap-2.5">
        <FiShield className="w-[22px] h-[22px] text-[#60a5fa]" />
        Create New Password
      </span>

      <h1 className="text-[48px] md:text-[56px] leading-[1.1] font-extrabold tracking-tight mt-6 mb-3 text-center">
        Reset your password
      </h1>

      <p className="text-[#cbd5e1] text-[17px] text-center max-w-[600px]">
        Enter your new password below.
      </p>

      <div className="w-[480px] max-w-full bg-[#0a1030] border border-[#1e3a8a] rounded-xl p-6 mt-6">

        <p className="text-[11px] tracking-[1.5px] text-[#cbd5e1] mb-3">NEW PASSWORD</p>
        <div className="flex items-center bg-[#13204a] px-4 py-3.5 rounded-[10px]">
          <FiLock className="w-5 h-5 text-[#60a5fa] mr-2" />
          <input
            type={showNew ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            className="bg-transparent outline-none w-full text-white placeholder:text-[#94a3b8]"
          />
          <span onClick={() => setShowNew(!showNew)} className="cursor-pointer">
            {showNew ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        <p className="text-[11px] tracking-[1.5px] text-[#cbd5e1] mt-5 mb-3">CONFIRM NEW PASSWORD</p>
        <div className="flex items-center bg-[#13204a] px-4 py-3.5 rounded-[10px]">
          <FiLock className="w-5 h-5 text-[#60a5fa] mr-2" />
          <input
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="bg-transparent outline-none w-full text-white placeholder:text-[#94a3b8]"
          />
          <span onClick={() => setShowConfirm(!showConfirm)} className="cursor-pointer">
            {showConfirm ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        <button
          onClick={handleReset}
          className="w-full py-3.5 rounded-[10px] bg-white text-[#020618] font-bold text-[15px] cursor-pointer mt-6"
        >
          Reset Password
        </button>

        <p
          onClick={() => navigate("/forgot-password")}
          className="text-[13px] mt-4 cursor-pointer text-center text-[#cbd5e1] flex items-center justify-center gap-1.5"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to Request Code
        </p>
      </div>
    </div>
  );
}