import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function PassportVisaTracker() {
  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    const loadData = async () => {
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

    loadData();
  }, []);

  const today = new Date();

  const getStatus = (dateValue) => {
    if (!dateValue)
      return "Unknown";

    const expiry =
      new Date(dateValue);

    const diff =
      (expiry - today) /
      (1000 *
        60 *
        60 *
        24);

    if (diff < 0)
      return "Expired";

    if (diff <= 60)
      return "Expiring Soon";

    return "Valid";
  };

  const passportExpiring =
    employees.filter(
      (employee) =>
        getStatus(
          employee[
            "Passport Expiry"
          ]
        ) ===
        "Expiring Soon"
    );

  const visaExpiring =
    employees.filter(
      (employee) =>
        getStatus(
          employee[
            "Visa Expiry"
          ]
        ) ===
        "Expiring Soon"
    );

  const filteredEmployees =
    employees.filter(
      (employee) =>
        String(
          employee[
            "Full Name"
          ] || ""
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
          )
    );

  const cardStyle = {
    backgroundColor:
      "white",
    padding: "20px",
    borderRadius:
      "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
  };

  return (
    <div>
      <h1
        style={{
          marginBottom: "25px",
        }}
      >
        Passport & Visa Tracker
      </h1>

      {/* KPI Cards */}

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
            Passports Expiring
          </h3>
          <h2>
            {
              passportExpiring.length
            }
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Visas Expiring
          </h3>
          <h2>
            {
              visaExpiring.length
            }
          </h2>
        </div>
      </div>

      {/* Search */}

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
            padding: "10px",
            width: "300px",
            border:
              "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
      </div>

      {/* Table */}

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
                Employee
              </th>

              <th style={th}>
                Passport Expiry
              </th>

              <th style={th}>
                Passport Status
              </th>

              <th style={th}>
                Visa Expiry
              </th>

              <th style={th}>
                Visa Status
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
                      employee[
                        "Passport Expiry"
                      ]
                    }
                  </td>

                  <td style={td}>
                    {getStatus(
                      employee[
                        "Passport Expiry"
                      ]
                    )}
                  </td>

                  <td style={td}>
                    {
                      employee[
                        "Visa Expiry"
                      ]
                    }
                  </td>

                  <td style={td}>
                    {getStatus(
                      employee[
                        "Visa Expiry"
                      ]
                    )}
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

export default PassportVisaTracker;