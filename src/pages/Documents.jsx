import { useState, useEffect } from "react";
import StatusBadge from "../components/StatusBadge";
import { loadExcel } from "../data/excelService";

function Documents() {
  const [employee, setEmployee] =
    useState(null);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    const loadData = async () => {
      const employeeId =
        localStorage.getItem(
          "employeeId"
        );

      const employees =
        await loadExcel(
          "/Employee.xlsx"
        );

      const emp = employees.find(
        (e) => e.ID === employeeId
      );

      setEmployee(emp);
    };

    loadData();
  }, []);

  if (!employee) {
    return <h2>Loading...</h2>;
  }

  const documentsData = [
    {
      name: "Passport",
      status: "Uploaded",
      expiry:
        employee[
          "Passport Expiry"
        ] || "N/A",
    },
    {
      name: "Visa / Aadhar",
      status: "Uploaded",
      expiry:
        employee[
          "Visa Expiry"
        ] || "N/A",
    },
  ];

  const filteredDocuments =
    documentsData.filter((doc) =>
      doc.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const uploadedCount =
    documentsData.filter(
      (doc) =>
        doc.status ===
        "Uploaded"
    ).length;

  const pendingCount =
    documentsData.filter(
      (doc) =>
        doc.status ===
        "Pending"
    ).length;

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
  };

  const buttonStyle = {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "6px",
  };

  return (
    <div>
      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        Documents
      </h1>

      {/* Info Button */}
      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <button
          disabled
          style={{
            ...buttonStyle,
            backgroundColor:
              "#9ca3af",
            color: "white",
            cursor:
              "not-allowed",
          }}
        >
          HR Managed Documents
        </button>
      </div>

      {/* Summary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        <div style={cardStyle}>
          <h3>
            Total Documents
          </h3>
          <h2>
            {
              documentsData.length
            }
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>Uploaded</h3>
          <h2>
            {uploadedCount}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>Pending</h3>
          <h2>
            {pendingCount}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Employee ID
          </h3>
          <h2>
            {employee.ID}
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
          placeholder="Search document..."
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

      {/* Documents Table */}
      <div
        style={{
          backgroundColor:
            "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.1)",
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
              <th style={tableHeader}>
                Document
              </th>

              <th style={tableHeader}>
                Status
              </th>

              <th style={tableHeader}>
                Expiry Date
              </th>

              <th style={tableHeader}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredDocuments.map(
              (
                doc,
                index
              ) => (
                <tr
                  key={index}
                >
                  <td
                    style={
                      tableCell
                    }
                  >
                    {doc.name}
                  </td>

                  <td
                    style={
                      tableCell
                    }
                  >
                    <StatusBadge
                      status={
                        doc.status
                      }
                    />
                  </td>

                  <td
                    style={
                      tableCell
                    }
                  >
                    {doc.expiry}
                  </td>

                  <td
                    style={
                      tableCell
                    }
                  >
                    <button
                      disabled
                      style={{
                        ...buttonStyle,
                        backgroundColor:
                          "#9ca3af",
                        color:
                          "white",
                        cursor:
                          "not-allowed",
                      }}
                    >
                      Coming Soon
                    </button>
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

const tableHeader = {
  textAlign: "left",
  borderBottom:
    "1px solid #ddd",
  padding: "12px",
};

const tableCell = {
  padding: "12px",
  borderBottom:
    "1px solid #eee",
};

export default Documents;