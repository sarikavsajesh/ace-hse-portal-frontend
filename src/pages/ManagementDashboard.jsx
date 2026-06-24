import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadExcel } from "../data/excelService";

function ManagementDashboard() {
  const navigate = useNavigate();

  const [employees, setEmployees] =
    useState([]);

  const [ppeRecords, setPpeRecords] =
    useState([]);

  const [violations, setViolations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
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

        const violationData =
          await loadExcel(
            "/Violations.xlsx",
            1
          );

        setEmployees(
          employeeData
        );

        setPpeRecords(
          ppeData
        );

        setViolations(
          violationData
        );
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    };

    loadData();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  const totalEmployees =
    employees.length;

  const activeEmployees =
    employees.filter(
      (e) =>
        String(
          e.Status || ""
        ).toLowerCase() ===
        "active"
    ).length;

  const companies =
    [
      ...new Set(
        employees.map(
          (e) => e.Company
        )
      ),
    ].length;

  const nationalities =
    [
      ...new Set(
        employees.map(
          (e) =>
            e.Nationality
        )
      ),
    ].length;

  const totalPPE =
    ppeRecords.length;

  const totalViolations =
    violations.length;

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
  };

  const sectionStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
  };

  const actionButton = {
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor:
      "#1e3a8a",
    color: "white",
    fontWeight: "600",
  };

  const today = new Date();

  const passportExpiring =
    employees.filter(
      (employee) => {
        const expiry =
          new Date(
            employee[
              "Passport Expiry"
            ]
          );

        const diff =
          (expiry - today) /
          (1000 *
            60 *
            60 *
            24);

        return (
          diff >= 0 &&
          diff <= 60
        );
      }
    );

  const visaExpiring =
    employees.filter(
      (employee) => {
        const expiry =
          new Date(
            employee[
              "Visa Expiry"
            ]
          );

        const diff =
          (expiry - today) /
          (1000 *
            60 *
            60 *
            24);

        return (
          diff >= 0 &&
          diff <= 60
        );
      }
    );

  return (
    <div>
      <h1
        style={{
          marginBottom: "25px",
        }}
      >
        Management Dashboard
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
            {totalEmployees}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Active Employees
          </h3>
          <h2>
            {activeEmployees}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Companies
          </h3>
          <h2>
            {companies}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Nationalities
          </h3>
          <h2>
            {nationalities}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            PPE Records
          </h3>
          <h2>
            {totalPPE}
          </h2>
        </div>

        <div style={cardStyle}>
          <h3>
            Safety Violations
          </h3>
          <h2>
            {totalViolations}
          </h2>
        </div>
      </div>

      {/* Quick Actions */}

      <div style={sectionStyle}>
        <h2>
          Quick Actions
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "15px",
          }}
        >
          <button
            style={
              actionButton
            }
            onClick={() =>
              navigate(
                "/ppe-monitoring"
              )
            }
          >
            PPE Monitoring
          </button>

          <button
            style={
              actionButton
            }
            onClick={() =>
              navigate(
                "/passport-visa-tracker"
              )
            }
          >
            Passport & Visa Tracker
          </button>
        </div>
      </div>

      {/* Passport Alert */}

      <div style={sectionStyle}>
        <h2>
          Passport Expiry Alerts
        </h2>

        <p>
          Employees with
          passports expiring
          within 60 days:
        </p>

        <h3>
          {
            passportExpiring.length
          }
        </h3>
      </div>

      {/* Visa Alert */}

      <div style={sectionStyle}>
        <h2>
          Visa Expiry Alerts
        </h2>

        <p>
          Employees with visas
          expiring within 60
          days:
        </p>

        <h3>
          {
            visaExpiring.length
          }
        </h3>
      </div>

      {/* Employee Summary */}

      <div style={sectionStyle}>
        <h2>
          Employee Summary
        </h2>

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
                Name
              </th>

              <th style={th}>
                Company
              </th>

              <th style={th}>
                Nationality
              </th>

              <th style={th}>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {employees
              .slice(0, 10)
              .map(
                (
                  employee,
                  index
                ) => (
                  <tr
                    key={index}
                  >
                    <td style={td}>
                      {
                        employee.ID
                      }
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
                        employee.Company
                      }
                    </td>

                    <td style={td}>
                      {
                        employee.Nationality
                      }
                    </td>

                    <td style={td}>
                      {
                        employee.Status
                      }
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

export default ManagementDashboard;