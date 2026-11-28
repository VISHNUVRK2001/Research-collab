import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import NavbarItem from "../UIComponents/NavbarItem";

const Navbar = () => {
  const { getUserRole, logout, user } = useAuth(); // Assuming 'user' exists for names
  const navigate = useNavigate();
  const role = getUserRole();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    if (!role) navigate("/login");
  }, [role, navigate]);

  if (!role) return null;

  return (
    <>
      <nav className="bg-[#004e89] text-white px-6 py-3 flex items-center justify-between shadow-md relative z-50">
        <div className="text-xl font-bold tracking-wider">RESEARCHCOLLAB</div>

        <div className="flex items-center space-x-8">
          <div className="border border-yellow-400 text-yellow-400 px-3 py-1 rounded-md text-xs font-bold uppercase">
            {user?.username || "demo"} / {role}
          </div>

          {/* Shared Home Link */}
          <NavbarItem to={role === "mentor" ? "/home" : "/"} label="Home" />

          {/* Role-Based Links */}
          {role === "mentor" ? (
            <>
              <div
                className="relative group"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button className="hover:text-gray-300 text-sm font-medium py-2">
                  Research Topics
                </button>

                {isDropdownOpen && (
                  <div className="absolute left-0 mt-0 w-40 bg-white rounded-md shadow-xl py-2 border border-gray-100">
                    <Link to="/add-topic" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#004e89] text-xs font-semibold">
                      Add Topic
                    </Link>
                    <Link to="/view-topics" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#004e89] text-xs font-semibold">
                      View Topics
                    </Link>
                  </div>
                )}
              </div>

              <NavbarItem to="/view-proposals" label="Proposal Submissions" />
            </>
          ) : (
            <>
              {/* Researcher Specific Links */}
              <NavbarItem to="/view-topics" label="Mentor Topics" />
              <NavbarItem to="/my-proposals" label="My Proposals" />
            </>
          )}

          <a
            href="https://www.vishnurk.online/#work"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/20"
            title="Go to Vishnu's Portfolio"
          >
            <span>Portfolio</span>
            <span className="text-[11px]">↗</span>
          </a>

          <button
            className="bg-[#ef4444] hover:bg-red-600 px-4 py-1.5 rounded text-white font-semibold text-sm transition-colors"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </nav>

      <Outlet />
    </>
  );
};

export default Navbar;