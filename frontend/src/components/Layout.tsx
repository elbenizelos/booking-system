// frontend/src/components/Layout.tsx
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiCalendar,
  FiUsers,
  FiScissors,
  FiDollarSign,
  FiLogOut,
  FiSettings,
  FiTrendingUp,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();
  const nav = useNavigate();
  const location = useLocation();

  function handleLogout() {
    logout();
    nav("/login");
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* SIDEBAR */}
      <aside
        className={`${
          open ? "w-64" : "w-0"
        } bg-black/30 backdrop-blur-xl border-r border-white/10 overflow-hidden transition-all duration-300`}
      >
        <div className="p-6 h-full flex flex-col">
          <h1 className="text-2xl font-bold mb-6">Studio</h1>

          <nav className="flex flex-col gap-3 flex-1">
            <SidebarLink
              to="/dashboard"
              icon={<FiCalendar />}
              label="Dashboard"
              active={location.pathname === "/dashboard"}
            />

            <SidebarLink
              to="/bookings"
              icon={<FiCalendar />}
              label="Bookings"
              active={location.pathname === "/bookings"}
            />

            <SidebarLink
              to="/clients"
              icon={<FiUsers />}
              label="Clients"
              active={location.pathname === "/clients"}
            />

            <SidebarLink
              to="/services"
              icon={<FiScissors />}
              label="Services"
              active={location.pathname === "/services"}
            />

            <SidebarLink
              to="/staff"
              icon={<FiUsers />}
              label="Staff"
              active={location.pathname === "/staff"}
            />

            <SidebarLink
              to="/payments"
              icon={<FiDollarSign />}
              label="Payments"
              active={location.pathname === "/payments"}
            />

            <SidebarLink
              to="/statistics"
              icon={<FiTrendingUp />}
              label="Statistics"
              active={location.pathname === "/statistics"}
            />

            <SidebarLink
              to="/settings"
              icon={<FiSettings />}
              label="Settings"
              active={location.pathname === "/settings"}
            />
          </nav>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-red-400 hover:text-red-500 transition mt-4"
          >
            <FiLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 relative">
        {/* HAMBURGER */}
        <button
          onClick={() => setOpen(!open)}
          className="absolute top-4 left-4 bg-white/10 p-3 rounded-full hover:bg-white/20 transition"
        >
          <FiMenu className="text-xl" />
        </button>

        {/* PAGE CONTENT */}
        <div className="pt-14 animate-fadeIn">{children}</div>
      </main>
    </div>
  );
}

/* -----------------------------------------------
   SIDEBAR LINK
------------------------------------------------ */
function SidebarLink({
  to,
  icon,
  label,
  active,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition 
        ${active ? "bg-white/20" : "hover:bg-white/10"}`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-lg">{label}</span>
    </Link>
  );
}
