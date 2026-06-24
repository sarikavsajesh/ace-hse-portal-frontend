import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function SafetyViolations() {
  const [violations, setViolations] =
    useState([]);

  useEffect(() => {
    loadViolations();
  }, []);

  const loadViolations = async () => {
    try {
      const data =
        await loadExcel(
          "/Violations.xlsx",
          1
        );

      const employeeId =
        localStorage.getItem(
          "employeeId"
        );

      const cleaned =
        data.map((row) => {
          const cleanRow = {};

          Object.keys(row).forEach(
            (key) => {
              cleanRow[
                String(key).trim()
              ] = row[key];
            }
          );

          return cleanRow;
        });

      console.log(
        "Logged In Employee ID:",
        employeeId
      );

      console.log(
        "First Violation Record:"
      );
      console.log(cleaned[0]);

      const employeeRecords =
        cleaned.filter((item) =>
          Object.values(item)
            .join(" ")
            .toUpperCase()
            .includes(
              String(
                employeeId
              ).toUpperCase()
            )
        );

      console.log(
        "Matching Records:",
        employeeRecords.length
      );

      setViolations(
        employeeRecords
      );
    } catch (error) {
      console.error(
        "Violation Error:",
        error
      );
    }
  };

  const totalDeduction =
    violations.reduce(
      (sum, item) =>
        sum +
        Number(
          item["Deduction"] || 0
        ),
      0
    );

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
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
        Safety Violations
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
            Total Violations
          </h3>
          <h2>
            {violations.length}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Employee ID
          </h3>
          <h2>
            {localStorage.getItem(
              "employeeId"
            )}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Total Deduction
          </h3>
          <h2>
            AED {totalDeduction}
          </h2>
        </div>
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
        {violations.length ===
        0 ? (
          <p>
            No violation
            records found.
          </p>
        ) : (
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
                  HRMS Ref
                </th>
                <th style={th}>
                  Date
                </th>
                <th style={th}>
                  Card Type
                </th>
                <th style={th}>
                  Deduction
                </th>
                <th style={th}>
                  Description
                </th>
              </tr>
            </thead>

            <tbody>
              {violations.map(
                (
                  item,
                  index
                ) => (
                  <tr
                    key={
                      index
                    }
                  >
                    <td
                      style={
                        td
                      }
                    >
                      {
                        item[
                          "HRMS REF NO"
                        ]
                      }
                    </td>

                    <td
                      style={
                        td
                      }
                    >
                      {
                        item.Date
                      }
                    </td>

                    <td
                      style={
                        td
                      }
                    >
                      {
                        item[
                          "CARD TYPE"
                        ]
                      }
                    </td>

                    <td
                      style={
                        td
                      }
                    >
                      AED{" "}
                      {
                        item[
                          "Deduction"
                        ]
                      }
                    </td>

                    <td
                      style={
                        td
                      }
                    >
                      {
                        item.Description
                      }
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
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

export default SafetyViolations;