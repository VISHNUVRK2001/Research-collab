import { Link } from "react-router-dom";

const NavbarItem = ({ to, label, onClick, className = "" }) => {
  const baseClass = "hover:text-gray-300 text-sm font-medium transition-colors";
  
  if (to) {
    return (
      <Link to={to} className={`${baseClass} ${className}`}>
        {label}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClass} ${className}`}>
      {label}
    </button>
  );
};

export default NavbarItem;