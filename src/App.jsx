import { Routes, Route, Navigate } from "react-router-dom";
import { AuthLayout } from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ResetPassword from "./pages/auth/ResetPassword";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Otp from "./pages/auth/Otp";
import "./index.css";

function Home() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center text-white text-center">
      <h1 className="text-3xl font-bold">Welcome to LinkVault</h1>
      <p className="text-[#94A3B8] mt-2">You are logged in successfully</p>
      <button
        className="bg-white text-black px-6 py-2.5 rounded-lg mt-6 font-semibold"
        onClick={() => {
          localStorage.removeItem("accessToken");
          window.location.href = "/login";
        }}
      >
        Logout
      </button>
    </div>
  );
}

function App() {
  const token = localStorage.getItem("accessToken");

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/" element={token ? <Navigate to="/home" /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<ResetPassword />} />
        <Route path="/otp" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<Otp />} />
        <Route path="/home" element={token ? <Home /> : <Navigate to="/login" />} />
      </Route>
    </Routes>
  );
}

export default App;