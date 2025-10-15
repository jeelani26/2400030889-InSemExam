import React, { useState } from "react";

const SortableTable = () => {
  const initialData = [
    { name: "jeelani", department: "CSE", salary: 20000 },
    { name: "vinay", department: "ECE", salary: 30000 },
    { name: "sunny", department: "AI-DS", salary: 10000 },
   
  ];

  const [data, setData] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2>Employee Table</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th} onClick={() => handleSort("name")}>
              Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th style={styles.th} onClick={() => handleSort("department")}>
              Department {sortConfig.key === "department" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th style={styles.th} onClick={() => handleSort("salary")}>
              Salary {sortConfig.key === "salary" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, index) => (
            <tr
              key={index}
              style={{
                ...styles.tr,
                backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
              }}
            >
              <td style={styles.td}>{emp.name}</td>
              <td style={styles.td}>{emp.department}</td>
              <td style={styles.td}>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    cursor: "pointer",
  },
  th: {
    border: "1px solid #ccc",
    padding: "10px",
    backgroundColor: "#eaeaea",
  },
  td: {
    border: "1px solid #ccc",
    padding: "10px",
  },
  tr: {
    transition: "background-color 0.2s ease",
  },
};

export default SortableTable;
