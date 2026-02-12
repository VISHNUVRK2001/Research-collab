import React from 'react'
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const ResearcherNavbar = () => {
  const {logout} = useAuth()
  return (
    <nav className="bg-[#004e89] text-white px-6 py-3 flex items-center justify-between shadow-md">
      <div className="text-xl font-bold tracking-wider">RESEARCHCOLLAB</div>
      
      <div className="flex items-center space-x-8 text-sm font-medium">
        {/* Yellow Status Box */}
        <div className="border border-yellow-400 text-yellow-400 px-3 py-1 rounded-md text-xs font-bold">
          demo researcher / researcher
        </div>
        
        <Link to="#" className="hover:text-gray-300">Home</Link>
        <Link to="#" className="hover:text-gray-300">Mentor Topics</Link>
        <Link to="#" className="hover:text-gray-300">My Proposals</Link>
        
        <button className="bg-[#ef4444] hover:bg-red-600 px-4 py-1.5 rounded text-white font-semibold transition-colors" onClick={() => logout()}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default ResearcherNavbar;