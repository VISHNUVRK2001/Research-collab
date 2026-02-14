import React from 'react';

const Textarea = ({ label, registration, error, placeholder }) => {
  return (
    <div className="mb-5 text-left">
      <label className="block text-gray-700 text-[15px] font-semibold mb-1">
        {label}: <span className="text-red-500">*</span>
      </label>
      <textarea
        {...registration}
        placeholder={placeholder}
        className={`w-full p-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#005596] min-h-[90px] transition-all duration-200 bg-white text-gray-800 ${
          error ? 'border-red-400' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-red-500 text-[12px] mt-1 font-medium">{error.message}</p>}
    </div>
  );
};

export default Textarea;