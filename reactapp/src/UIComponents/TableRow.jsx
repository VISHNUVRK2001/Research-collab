//////////////// Table row ////////////////////////


import React from 'react';

const TableRow = ({ children, className = "" }) => (
  <tr className={`hover:bg-gray-50 transition-colors duration-200 ${className}`}>
    {children}
  </tr>
);

export default TableRow;