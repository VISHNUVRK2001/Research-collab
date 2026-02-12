<<<<<<< HEAD


=======
>>>>>>> 486cfbb1e061473eb295a1265102907d8a1b92d9
import React from 'react';

const Table = ({ headers, children }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#f0f5fa] text-gray-700">
            {headers.map((header, index) => (
              <th key={index} className="px-4 py-3 font-semibold text-sm border-b">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {children}
        </tbody>
      </table>
    </div>
  );
};

export default Table;