import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const MentorNavbar = () => {
  const { logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-[#004e89] text-white px-6 py-3 flex items-center justify-between shadow-md relative z-50">
      <div className="text-xl font-bold tracking-wider">RESEARCHCOLLAB</div>

      <div className="flex items-center space-x-8 text-sm font-medium">
        
        <div className="border border-yellow-400 text-yellow-400 px-3 py-1 rounded-md text-xs font-bold">
          demo mentor / mentor
        </div>

        <Link to="/home" className="hover:text-gray-300">Home</Link>

        {/* Research Topics Dropdown Container */}
        <div 
          className="relative group"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
        >
          <button className="hover:text-gray-300 flex items-center py-2">
            Research Topics
          </button>

          {/* Dropdown Menu Box */}
          {isDropdownOpen && (
            <div className="absolute left-0 mt-0 w-40 bg-white rounded-md shadow-xl py-2 transition-all duration-200 border border-gray-100">
              <Link
                to="/add-topic"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#004e89] text-xs font-semibold"
              >
                Add Topic
              </Link>
              <Link
                to="/view-topics"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-[#004e89] text-xs font-semibold"
              >
                View Topics
              </Link>
            </div>
          )}
        </div>

        <Link to="/view-proposals" className="hover:text-gray-300">
          Proposal Submissions
        </Link>

        <button
          className="bg-[#ef4444] hover:bg-red-600 px-4 py-1.5 rounded text-white font-semibold transition-colors"
          onClick={() => logout()}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default MentorNavbar;
