<<<<<<< HEAD


=======
>>>>>>> 486cfbb1e061473eb295a1265102907d8a1b92d9
const SelectField = ({ label, options, error, required, registration }) => (
    <div className="mb-4 text-left">
      <label className="block text-gray-700 text-sm font-bold mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        {...registration}
        className={`w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white cursor-pointer ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        <option value="">Select Type</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      {error && <p className="text-red-500 text-[11px] mt-1">{error.message}</p>}
    </div>
  );
  
  export default SelectField;