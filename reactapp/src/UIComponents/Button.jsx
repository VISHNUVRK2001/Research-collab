////////////////Button Ui component ////////////////////
const Button = ({ children, onClick, type = "button", className = "" }) => (
    <button
      type={type}
      onClick={onClick}
      className={`w-full bg-[#005596] hover:bg-[#00447a] text-white font-semibold py-2.5 px-4 rounded-md transition duration-200 ${className}`}
    >
      {children}
    </button>
  );
  
  export default Button;