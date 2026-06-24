import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function ViolationMonitoring() {
  const [violations, setViolations] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data =
        await loadExcel(
          "/Violations.xlsx",
          1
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

      setViolations(cleaned);
    } catch (error) {
      console.error(error);
    }
  };

  const filtered =
    violations.filter(
      (item) =>
        String(
          item.NAME || ""
        )
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        String(
          item["ID /EID"] || ""
        )
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  const totalDeduction =
    violations.reduce(
      (sum, item) =>
        sum +
        Number(
          item.Deduction || 0
        ),
      0
    );

  const redCards =
    violations.filter(
      (item) =>
        String(
          item["CARD TYPE"] || ""
        )
          .toLowerCase()
          .includes("red")
    ).length;

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
  };

  return (
    <div>
      <h1>
        Violation Monitoring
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
            Total Deduction
          </h3>
          <h2>
            AED {totalDeduction}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>Red Cards</h3>
          <h2>{redCards}</h2>
        </div>
      </div>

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
          marginBottom: "20px",
        }}
      />

      <table
        style={{
          width: "100%",
          background: "white",
          borderCollapse:
            "collapse",
        }}
      >
        <thead>
          <tr>
            <th style={th}>
              Employee
            </th>
            <th style={th}>
              ID
            </th>
            <th style={th}>
              Date
            </th>
            <th style={th}>
              Card
            </th>
            <th style={th}>
              Deduction
            </th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(
            (
              item,
              index
            ) => (
              <tr key={index}>
                <td style={td}>
                  {item.NAME}
                </td>

                <td style={td}>
                  {
                    item[
                      "ID /EID"
                    ]
                  }
                </td>

                <td style={td}>
                  {item.Date}
                </td>

                <td style={td}>
                  {
                    item[
                      "CARD TYPE"
                    ]
                  }
                </td>

                <td style={td}>
                  AED{" "}
                  {
                    item
                      .Deduction
                  }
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
  textAlign: "left",
  padding: "12px",
  borderBottom: "1px solid #ddd",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #eee",
};

export default ViolationMonitoring;