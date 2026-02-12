import React from 'react'

const InputField = ({ label, placeholder, error, required, type = "text", registration, icon }) => (
  <div className="mb-6 text-left relative">
    <label className="block text-gray-700 text-sm font-bold mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        {...registration}
        className={`w-full px-3 py-2 border-b transition-colors focus:outline-none focus:border-purple-500 bg-transparent placeholder-gray-400 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {icon && <div className="absolute right-2 top-2">{icon}</div>}
    </div>
    {error && <p className="text-red-500 text-[11px] absolute mt-1">{error.message}</p>}
  </div>
);

export default InputField;