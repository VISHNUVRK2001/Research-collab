<<<<<<< HEAD


=======
>>>>>>> 486cfbb1e061473eb295a1265102907d8a1b92d9
import React from 'react';

const TableCell = ({ children, className = "" }) => (
  <td className={`px-4 py-4 text-sm text-gray-600 border-b border-gray-100 ${className}`}>
    {children}
  </td>
);

export default TableCell;