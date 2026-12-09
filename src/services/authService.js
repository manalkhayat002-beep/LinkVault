const API_URL = import.meta.env.VITE_API_URL;

async function request(endpoint, body) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const authService = {
  signup: (body) => request("/auth/signup", body),
  register: (body) => request("/auth/signup", body),
  login: (body) => request("/auth/login", body),
  verifyOtp: (body) => request("/auth/verify-otp", body),
  resendOtp: (body) => request("/auth/resend-otp", body),
  forgotPassword: (body) => request("/auth/forgot-password", body),
  resetPassword: (body) => request("/auth/reset-password", body),
};