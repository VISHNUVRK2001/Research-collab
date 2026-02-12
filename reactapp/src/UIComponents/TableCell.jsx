///////////////// Table Cell /////////////////////////

import React from 'react';

const TableCell = ({ children, className = "" }) => (
  <td className={`px-4 py-4 text-sm text-gray-600 border-b border-gray-100 ${className}`}>
    {children}
  </td>
);

export default TableCell;