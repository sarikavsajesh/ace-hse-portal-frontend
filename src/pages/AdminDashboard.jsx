import { useEffect, useState } from "react";
import { loadExcel } from "../data/excelService";

function AdminDashboard() {
  const [employees, setEmployees] =
    useState([]);

  const [ppeRecords, setPpeRecords] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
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
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  const activeEmployees =
    employees.filter(
      (employee) =>
        String(
          employee.Status || ""
        )
          .toLowerCase()
          .includes("active")
    ).length;

  const passportExpiring =
    employees.filter((employee) => {
      const expiry =
        employee[
          "Passport Expiry"
        ];

      if (!expiry) return false;

      const expiryDate =
        new Date(expiry);

      const today =
        new Date();

      const diffDays =
        (
          expiryDate - today
        ) /
        (1000 *
          60 *
          60 *
          24);

      return (
        diffDays >= 0 &&
        diffDays <= 90
      );
    }).length;

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1
        style={{
          marginBottom: "25px",
        }}
      >
        Admin Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3>Total Employees</h3>
          <h2>
            {employees.length}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>Active Employees</h3>
          <h2>
            {activeEmployees}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>PPE Records</h3>
          <h2>
            {ppeRecords.length}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Passport Expiring
          </h3>
          <h2>
            {passportExpiring}
          </h2>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <h2>
            👥 Employee
            Management
          </h2>

          <p>
            Manage employee
            records, profiles and
            information.
          </p>
        </div>

        <div style={cardStyle}>
          <h2>
            🦺 PPE Management
          </h2>

          <p>
            Monitor PPE issuance,
            tracking and
            compliance records.
          </p>
        </div>

        <div style={cardStyle}>
          <h2>
            👤 User Management
          </h2>

          <p>
            Manage employee,
            management and admin
            accounts.
          </p>
        </div>

        <div style={cardStyle}>
          <h2>📊 Reports</h2>

          <p>
            Generate employee,
            PPE and compliance
            reports.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;