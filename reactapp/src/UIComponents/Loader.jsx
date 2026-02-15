import React from 'react';

const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-10">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-[#005596] rounded-full animate-spin"></div>
      {message && (
        <p className="mt-3 text-sm font-medium text-gray-500 animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
};

export default Loader;