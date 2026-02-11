import { Outlet } from "react-router-dom";
import MentorNavbar from "../MentorComponents/MentorNavbar";
import ResearcherNavbar from "../ResearcherComponents/ResearcherNavbar";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
    const { getUserRole } = useAuth();
    const role = getUserRole();
  
    return (
      <nav>
        {role === 'mentor' ? <MentorNavbar /> : <ResearcherNavbar />}
        <Outlet/>
      </nav>
    );
};

export default Navbar