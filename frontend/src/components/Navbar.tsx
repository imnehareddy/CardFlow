
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CreditCard,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";

import {
  isAuthenticated,
  getCurrentUser,
  logoutUser,
} from "../services/authService";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const loggedIn = isAuthenticated();
  const user = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    setMenuOpen(false);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-3">
            <div className="bg-[#163B72] text-white p-2 rounded-md">
              <CreditCard size={22} />
            </div>

            <div>
              <h1 className="text-xl font-semibold text-[#102B50]">
                CardFlow
              </h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                Credit Card Management
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <Link
              to="/"
              className="text-sm font-medium text-slate-700 hover:text-blue-700"
            >
              Home
            </Link>

            {loggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-700"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>

                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <User size={16} />
                  {user?.fullName || "User"}
                </span>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-[#163B72] hover:bg-[#102F5D] text-white px-5 py-2.5 rounded-md text-sm font-medium"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-slate-700 hover:text-blue-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-[#163B72] hover:bg-[#102F5D] text-white px-5 py-2.5 rounded-md text-sm font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#102B50] p-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 py-5 space-y-4">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-slate-700"
            >
              Home
            </Link>

            {loggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>

                <p className="flex items-center gap-2 text-sm text-slate-500">
                  <User size={16} />
                  {user?.fullName || "User"}
                </p>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-[#163B72] text-white px-5 py-2.5 rounded-md text-sm font-medium"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-medium text-slate-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="inline-block bg-[#163B72] text-white px-5 py-2.5 rounded-md text-sm font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
