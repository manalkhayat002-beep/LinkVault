import { useState } from "react";
import { Link } from "react-router-dom";
import { authService } from "../../services/authService";
import { useGoogleLogin } from "@react-oauth/google";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const googleLogin = useGoogleLogin({
  onSuccess: async (res) => {
    try {
      const r = await axios.post(`${import.meta.env.VITE_API_URL}/auth/google`, {
        credential: res.access_token,
      })
      localStorage.setItem("token", r.data.token)
      navigate("/dashboard")
    } catch (err) {
      setError("Google login failed")
    }
  },
  onError: () => setError("Google login failed"),
})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await authService.login(form);
      localStorage.setItem("accessToken", data.accessToken || data.token);
      window.location.href = "/home";
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#020618] px-[24px]">
      <div className="w-full max-w-[520px] bg-[#0F172A] rounded-[12px] px-[24px] py-[40px]">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mt-4 text-white">Welcome back</h1>
          <p className="text-sm mt-2 text-[#94A3B8]">
            Sign in to your LinkVault account to access your saved links.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="text-xs font-bold text-white">EMAIL ADDRESS</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full mt-2 mb-4 rounded-[8px] px-3 py-3 outline-none bg-[#1E293B] text-white placeholder:text-[#64748B] border border-[#334155]"
          />

          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-white">PASSWORD</label>
            <Link to="/forgot-password" className="text-xs text-[#60A5FA] cursor-pointer">Forgot password?</Link>
          </div>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="w-full mt-2 mb-4 rounded-[8px] px-3 py-3 outline-none bg-[#1E293B] text-white placeholder:text-[#64748B] border border-[#334155]"
          />

          <label className="flex items-center gap-2 text-sm mb-5 text-white">
            <input type="checkbox" className="accent-white" /> Remember me on this device
          </label>

          {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}

          <button type="submit" disabled={loading} className="w-full py-3 rounded-[8px] font-semibold bg-white text-[#020618]">
            {loading ? "Loading..." : "Sign In →"}
          </button>
        </form>

        <p className="text-center text-xs my-5 text-[#64748B]">OR CONTINUE WITH</p>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => googleLogin()} className="py-3 rounded-[8px] text-sm bg-[#1E293B] text-white border border-[#334155]">G Google</button>
          <button className="py-3 rounded-[8px] text-sm bg-[#1E293B] text-white border border-[#334155]">GitHub</button>
        </div>

        <p className="text-center text-sm mt-6 text-[#94A3B8]">
          Don't have an account? <Link to="/signup" className="font-bold text-white cursor-pointer">Create one now →</Link>
        </p>

      </div>
    </div>
  );
}