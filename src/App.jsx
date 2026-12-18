import { Routes, Route, Navigate } from "react-router-dom";
import { AuthLayout } from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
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
        <Route
          path="/"
          element={token ? <Navigate to="/home" /> : <Navigate to="/login" />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/home"
          element={token ? <Home /> : <Navigate to="/login" />}
        />
      </Route>
    </Routes>
  );
}

export default App;
