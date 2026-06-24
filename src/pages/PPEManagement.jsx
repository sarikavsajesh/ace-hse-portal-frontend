import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function PPEManagement() {
  const [records, setRecords] =
    useState([]);

  useEffect(() => {
    loadPPE();
  }, []);

  const loadPPE = async () => {
    try {
      const data =
        await loadExcel(
          "/PPE.xlsx",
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

      setRecords(cleaned);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>PPE Management</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h3>
          Total PPE Records
        </h3>

        <h2>
          {records.length}
        </h2>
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
              Employee ID
            </th>

            <th style={th}>
              Name
            </th>

            <th style={th}>
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {records
            .slice(0, 50)
            .map(
              (
                record,
                index
              ) => (
                <tr
                  key={index}
                >
                  <td style={td}>
                    {
                      record[
                        "ID number"
                      ]
                    }
                  </td>

                  <td style={td}>
                    {
                      record.Name
                    }
                  </td>

                  <td style={td}>
                    {
                      record.Status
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

export default PPEManagement;