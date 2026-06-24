import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function PPEMonitoring() {
  const [ppeData, setPpeData] = useState([]);

 useEffect(() => {
  const loadData = async () => {
    try {
      const data = await loadExcel(
        "/PPE.xlsx",
        1
      );

      const cleaned = data.map((row) => {
        const cleanRow = {};

        Object.keys(row).forEach((key) => {
          cleanRow[String(key).trim()] =
            row[key];
        });

        return cleanRow;
      });

      setPpeData(cleaned);
    } catch (error) {
      console.error(error);
    }
  };

  loadData();
}, []);

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  };

  return (
    <div>
      <h1 style={{ marginBottom: "25px" }}>
        PPE Monitoring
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
          <h3>Total PPE Records</h3>
          <h2>{ppeData.length}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Employees Covered</h3>
          <h2>
            {
              new Set(
                ppeData.map(
                  (item) => item["ID number"]
                )
              ).size
            }
          </h2>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th style={th}>Employee ID</th>
              <th style={th}>Date</th>
              <th style={th}>Coverall</th>
              <th style={th}>Helmet</th>
              <th style={th}>Shoe</th>
              <th style={th}>Goggle</th>
            </tr>
          </thead>

          <tbody>
  {ppeData.slice(0, 100).map((item, index) => (
    <tr key={index}>
      <td style={td}>
        {item["ID number"]}
      </td>

      <td style={td}>
        {item.DATE}
      </td>

      <td style={td}>
        {item.COVERALL || "-"}
      </td>

      <td style={td}>
        {item.HELMET || "-"}
      </td>

      <td style={td}>
        {item.SHOE || "-"}
      </td>

      <td style={td}>
        {item.GOGGLE || "-"}
      </td>
    </tr>
  ))}
</tbody>
        </table>
      </div>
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

export default PPEMonitoring;