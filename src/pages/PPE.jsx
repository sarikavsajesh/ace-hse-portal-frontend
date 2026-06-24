import { useEffect, useState } from "react";
import StatusBadge from "../components/StatusBadge";
import { loadExcel } from "../data/excelService";

function PPE() {
  const [ppeData, setPpeData] =
    useState([]);

  useEffect(() => {
  const loadPPE = async () => {
    try {
      const data = await loadExcel(
  "/PPE.xlsx",
  1
);

      const employeeId =
        localStorage.getItem(
          "employeeId"
        );

      // Clean PPE Excel headers
      const cleanedData =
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

      console.log("Employee ID:", employeeId);

console.log(
  "First PPE ID:",
  cleanedData[0]["ID number"]
);

      const employeePPE =
  cleanedData.filter((item) => {
    const ppeId = String(
      item["ID number"] || ""
    )
      .trim()
      .toUpperCase();

    const loginId = String(
      employeeId || ""
    )
      .trim()
      .toUpperCase();

    return ppeId === loginId;
  });

      console.log(
        "Matching PPE Records:",
        employeePPE.length
      );
console.log(
  "Logged Employee:",
  employeeId
);

console.log(
  "Matching Records:",
  employeePPE.length
);

console.log(
  employeePPE.slice(0, 3)
);
      setPpeData(employeePPE);
    } catch (error) {
      console.error(
        "PPE Error:",
        error
      );
    }
  };

  loadPPE();
}, []);

  const cardStyle = {
    backgroundColor:
      "white",
    padding: "20px",
    borderRadius:
      "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
    marginBottom: "25px",
  };

  return (
    <div>
      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        PPE Management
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
            Employee
          </h3>

          <h2>
            {localStorage.getItem(
              "employeeName"
            )}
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
            PPE Records
          </h3>

          <h2>
            {ppeData.length}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>Status</h3>

          <h2>
            {ppeData.length >
            0
              ? "Available"
              : "No Records"}
          </h2>
        </div>
      </div>

      <div style={cardStyle}>
        <h2
          style={{
            marginBottom:
              "20px",
          }}
        >
          PPE Issue History
        </h2>

        {ppeData.length ===
        0 ? (
          <p>
            No PPE records
            found for this
            employee.
          </p>
        ) : (
          <table
            style={{
              width:
                "100%",
              borderCollapse:
                "collapse",
            }}
          >
            <thead>
              <tr>
                <th
                  style={
                    tableHeader
                  }
                >
                  Date
                </th>

                <th
                  style={
                    tableHeader
                  }
                >
                  Coverall
                </th>

                <th
                  style={
                    tableHeader
                  }
                >
                  Shoe
                </th>

                <th
                  style={
                    tableHeader
                  }
                >
                  Helmet
                </th>

                <th
                  style={
                    tableHeader
                  }
                >
                  Goggle
                </th>

                <th
                  style={
                    tableHeader
                  }
                >
                  Face Shield
                </th>

                <th
                  style={
                    tableHeader
                  }
                >
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {ppeData.map(
                (
                  record,
                  index
                ) => (
                  <tr
                    key={
                      index
                    }
                  >
                    <td
                      style={
                        tableCell
                      }
                    >
                      {
                        record.DATE
                      }
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {record["COVERALL"] || "-"}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {record["SHOE"] || "-"}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {record["HELMET"] || "-"}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {record["GOGGLE"] || "-"}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      {record["Face shield"] || "-"}
                    </td>

                    <td
                      style={
                        tableCell
                      }
                    >
                      <StatusBadge status="Issued" />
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

const tableHeader = {
  textAlign: "left",
  padding: "12px",
  borderBottom:
    "1px solid #ddd",
};

const tableCell = {
  padding: "12px",
  borderBottom:
    "1px solid #eee",
};

export default PPE;