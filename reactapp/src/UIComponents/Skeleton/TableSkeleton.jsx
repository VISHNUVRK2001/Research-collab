import React from 'react';
import TableRow from '../TableComponents/TableRow';
import TableCell from '../TableComponents/TableCell';

/**
 * TableSkeleton
 * @param {number} rows - Number of shimmer rows to show
 * @param {number} columns - Number of columns in the table
 */
const TableSkeleton = ({ rows = 5, columns = 6 }) => {
  const skeletonRows = Array.from({ length: rows });
  const skeletonCols = Array.from({ length: columns });

  return (
    <>
      {skeletonRows.map((_, rowIndex) => (
        <TableRow key={`skeleton-row-${rowIndex}`}>
          {skeletonCols.map((_, colIndex) => (
            <TableCell key={`skeleton-col-${colIndex}`}>
              {/* This div creates the pulse animation effect */}
              <div className="h-4 bg-gray-200 rounded-md animate-pulse w-full"></div>
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
};

export default TableSkeleton;