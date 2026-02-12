////////////////Input field ////////////////////////

const InputField = ({ label, placeholder, error, required, registration }) => (
    <div className="mb-4 text-left">
      <label className="block text-gray-700 text-sm font-bold mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        {...registration}
        className={`w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 transition-colors ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="text-red-500 text-[11px] mt-1">{error.message}</p>}
    </div>
  );
  
  export default InputField;