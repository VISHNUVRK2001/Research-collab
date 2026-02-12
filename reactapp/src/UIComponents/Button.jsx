<<<<<<< HEAD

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
=======
const Button = ({ children, onClick, type = "button", className = "", disabled, ...props }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled} // THIS IS THE FIX
    {...props}
    className={`w-full bg-[#005596] hover:bg-[#00447a] text-white font-semibold py-2.5 px-4 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

export default Button;
>>>>>>> 486cfbb1e061473eb295a1265102907d8a1b92d9
