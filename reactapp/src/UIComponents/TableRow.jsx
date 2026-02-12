<<<<<<< HEAD



=======
>>>>>>> 486cfbb1e061473eb295a1265102907d8a1b92d9
import React from 'react';

const TableRow = ({ children, className = "" }) => (
  <tr className={`hover:bg-gray-50 transition-colors duration-200 ${className}`}>
    {children}
  </tr>
);

export default TableRow;