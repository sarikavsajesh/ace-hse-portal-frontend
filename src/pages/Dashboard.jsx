
import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import { loadExcel } from "../data/excelService";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [employee, setEmployee] =
    useState(null);

  const [violationCount, setViolationCount] =
    useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        const employeeId =
          localStorage.getItem(
            "employeeId"
          );

        const employees =
          await loadExcel(
            "/Employee.xlsx",
            0
          );

        const emp =
          employees.find(
            (e) =>
              String(e.ID)
                .trim()
                .toUpperCase() ===
              String(employeeId)
                .trim()
                .toUpperCase()
          );

        setEmployee(emp);

        const violations =
          await loadExcel(
            "/Violations.xlsx",
            1
          );

        const cleanedViolations =
          violations.map((row) => {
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

        const employeeViolations =
          cleanedViolations.filter(
            (item) =>
              Object.values(item)
                .join(" ")
                .toUpperCase()
                .includes(
                  String(
                    employeeId
                  ).toUpperCase()
                )
          );

        setViolationCount(
          employeeViolations.length
        );
      } catch (error) {
        console.error(
          "Dashboard Error:",
          error
        );
      }
    };

    loadData();
  }, []);

  if (!employee) {
    return <h2>Loading...</h2>;
  }

  const quickActionStyle = {
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor:
      "#2563eb",
    color: "white",
    fontWeight: "600",
  };

  const sectionStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
    marginTop: "25px",
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <img
          src="/ace.jpg"
          alt="ACE Logo"
          style={{
            height: "70px",
            width: "auto",
          }}
        />

        <h1
          style={{
            margin: 0,
          }}
        >
          ACE HSE Employee Dashboard
        </h1>
      </div>

      <p
        style={{
          color: "#6b7280",
          marginBottom: "25px",
        }}
      >
        Welcome,{" "}
        {
          employee[
            "Full Name"
          ]
        }
      </p>

      <div style={sectionStyle}>
        <h2>Employee Profile</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "10px",
          }}
        >
          <div>
            <strong>Name:</strong>{" "}
            {
              employee[
                "Full Name"
              ]
            }
          </div>

          <div>
            <strong>
              Employee ID:
            </strong>{" "}
            {employee.ID}
          </div>

          <div>
            <strong>
              Company:
            </strong>{" "}
            {employee.Company}
          </div>

          <div>
            <strong>
              Status:
            </strong>{" "}
            {employee.Status}
          </div>
        </div>
      </div>

      <div style={sectionStyle}>
        <h2>Quick Actions</h2>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "15px",
          }}
        >
          <button
            style={
              quickActionStyle
            }
            onClick={() =>
              navigate(
                "/documents"
              )
            }
          >
            Documents
          </button>

          <button
            style={
              quickActionStyle
            }
            onClick={() =>
              navigate("/ppe")
            }
          >
            PPE
          </button>

          <button
            style={
              quickActionStyle
            }
            onClick={() =>
              navigate(
                "/profile"
              )
            }
          >
            Profile
          </button>

          <button
            style={
              quickActionStyle
            }
            onClick={() =>
              navigate(
                "/safety-violations"
              )
            }
          >
            Violations
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <DashboardCard
          title="Nationality"
          value={
            employee.Nationality
          }
          icon="🌍"
          subtitle="Employee Nationality"
        />

        <DashboardCard
          title="Passport"
          value={
            employee[
              "Passport Number"
            ]
          }
          icon="📘"
          subtitle={
            employee[
              "Passport Expiry"
            ]
          }
        />

        <DashboardCard
          title="Visa"
          value={
            employee[
              "Visa/Aadhar"
            ]
          }
          icon="🛂"
          subtitle={
            employee[
              "Visa Expiry"
            ]
          }
        />

        <DashboardCard
          title="Company"
          value={
            employee.Company
          }
          icon="🏢"
          subtitle="Current Employer"
        />

        <DashboardCard
          title="Safety Violations"
          value={violationCount}
          icon="⚠️"
          subtitle="Recorded Violations"
        />
      </div>
    </div>
  );
}

export default Dashboard;
