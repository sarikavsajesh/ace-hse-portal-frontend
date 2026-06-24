import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function EmployeeManagement() {
  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data =
        await loadExcel(
          "/Employee.xlsx",
          0
        );

      setEmployees(data);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredEmployees =
    employees.filter((employee) =>
      String(
        employee["Full Name"] || ""
      )
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      String(employee.ID || "")
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div>
      <h1>
        Employee Management
      </h1>

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            padding: "10px",
            width: "300px",
          }}
        />

        <button
  disabled
  style={{
    ...buttonStyle,
    background: "#9ca3af",
    cursor: "not-allowed",
  }}
>
  HR Managed
</button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse:
            "collapse",
          background:
            "white",
        }}
      >
        <thead>
          <tr>
            <th style={th}>
              ID
            </th>
            <th style={th}>
              Name
            </th>
            <th style={th}>
              Company
            </th>
            <th style={th}>
              Status
            </th>
            <th style={th}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map(
            (
              employee,
              index
            ) => (
              <tr key={index}>
                <td style={td}>
                  {employee.ID}
                </td>

                <td style={td}>
                  {
                    employee[
                      "Full Name"
                    ]
                  }
                </td>

                <td style={td}>
                  {
                    employee.Company
                  }
                </td>

                <td style={td}>
                  {
                    employee.Status
                  }
                </td>

                <td style={td}>
                  <button
  disabled
  style={{
    ...buttonStyle,
    background: "#9ca3af",
    cursor: "not-allowed",
  }}
>
  View
</button>

<button
  disabled
  style={{
    ...buttonStyle,
    background: "#9ca3af",
    cursor: "not-allowed",
  }}
>
  Edit
</button>

<button
  disabled
  style={{
    ...buttonStyle,
    background: "#9ca3af",
    cursor: "not-allowed",
  }}
>
  Delete
</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  padding: "12px",
  borderBottom:
    "1px solid #ddd",
  textAlign: "left",
};

const td = {
  padding: "12px",
  borderBottom:
    "1px solid #eee",
};

const buttonStyle = {
  padding: "6px 10px",
  marginRight: "5px",
  border: "none",
  borderRadius: "5px",
  background: "#1e3a8a",
  color: "white",
  cursor: "pointer",
};

export default EmployeeManagement;