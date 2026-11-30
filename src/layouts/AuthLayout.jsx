import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#o20617] flex items-center px-4 py-10">
      <Outlet />
    </div>
  );
}