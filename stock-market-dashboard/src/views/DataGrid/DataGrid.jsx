import React from "react";
import "./DataGrid.css"; // Optional: For additional styling

const DataGrid = ({ rows, columns, onRowsChange }) => {
  const handleCheckboxChange = (index) => {
    const updatedRows = [...rows];
    updatedRows[index].checkbox = !updatedRows[index].checkbox;
    onRowsChange(updatedRows);
  };

  const handleEditChange = (e, index, key) => {
    const updatedRows = [...rows];
    updatedRows[index][key] = e.target.value;
    onRowsChange(updatedRows);
  };

  return (
    <div className="data-grid-container">
      <table className="data-grid-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={{ width: col.width }}>
                {col.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.key === "checkbox" ? (
                    <input
                      type="checkbox"
                      checked={row.checkbox}
                      onChange={() => handleCheckboxChange(rowIndex)}
                    />
                  ) : (
                    <input
                      type="text"
                      value={row[col.key]}
                      onChange={(e) => handleEditChange(e, rowIndex, col.key)}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataGrid;
