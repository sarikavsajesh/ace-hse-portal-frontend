import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function EmployeeDirectory() {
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
    employees.filter(
      (employee) =>
        String(
          employee["Full Name"] || ""
        )
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        String(
          employee.ID || ""
        )
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        String(
          employee.Company || ""
        )
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <div>
      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        Employee Directory
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        <div style={cardStyle}>
          <h3>
            Total Employees
          </h3>
          <h2>
            {employees.length}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Companies
          </h3>
          <h2>
            {
              [
                ...new Set(
                  employees.map(
                    (e) =>
                      e.Company
                  )
                ),
              ].length
            }
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Nationalities
          </h3>
          <h2>
            {
              [
                ...new Set(
                  employees.map(
                    (e) =>
                      e.Nationality
                  )
                ),
              ].length
            }
          </h2>
        </div>
      </div>

      <div
        style={{
          marginBottom: "20px",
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
            width: "320px",
            padding: "10px",
            border:
              "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
      </div>

      <div
        style={{
          backgroundColor:
            "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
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
                Nationality
              </th>

              <th style={th}>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map(
              (
                employee,
                index
              ) => (
                <tr
                  key={index}
                >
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
                      employee.Nationality
                    }
                  </td>

                  <td style={td}>
                    {
                      employee.Status
                    }
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow:
    "0 2px 10px rgba(0,0,0,0.08)",
};

const th = {
  textAlign: "left",
  padding: "12px",
  borderBottom:
    "1px solid #ddd",
};

const td = {
  padding: "12px",
  borderBottom:
    "1px solid #eee",
};

export default EmployeeDirectory;