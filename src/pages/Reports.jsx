import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function Reports() {
  const [employees, setEmployees] =
    useState([]);

  const [ppeRecords, setPpeRecords] =
    useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const employeeData =
      await loadExcel(
        "/Employee.xlsx",
        0
      );

    const ppeData =
      await loadExcel(
        "/PPE.xlsx",
        1
      );

    setEmployees(employeeData);
    setPpeRecords(ppeData);
  };

  return (
    <div>
      <h1>Reports</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div style={card}>
          <h3>
            Employee Summary
          </h3>

          <h2>
            {employees.length}
          </h2>
        </div>

        <div style={card}>
          <h3>
            PPE Summary
          </h3>

          <h2>
            {ppeRecords.length}
          </h2>
        </div>

        <div style={card}>
          <h3>
            Compliance Report
          </h3>

          <h2>Available</h2>
        </div>
      </div>
    </div>
  );
}

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
};

export default Reports;