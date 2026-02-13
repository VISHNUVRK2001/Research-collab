import { Outlet, useNavigate } from "react-router-dom";
import MentorNavbar from "../MentorComponents/MentorNavbar";
import ResearcherNavbar from "../ResearcherComponents/ResearcherNavbar";
import useAuth from "../hooks/useAuth";
import { useEffect } from "react";

const Navbar = () => {
    const { getUserRole } = useAuth();
    const navigate = useNavigate()
    const role = getUserRole();
    useEffect(() => {
      if(!role){
        navigate('/login')
      }
    }, [])
  
    return (
      <div>
        {role === 'mentor' ? <MentorNavbar /> : <ResearcherNavbar />}
        <Outlet/>
      </div>
    );
};

export default Navbar
