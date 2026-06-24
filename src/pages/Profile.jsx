import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import StatusBadge from "../components/StatusBadge";
import { loadExcel } from "../data/excelService";

function Profile() {
  const navigate = useNavigate();

  const [employee, setEmployee] =
    useState(null);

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
      } catch (error) {
        console.error(
          "Profile Error:",
          error
        );
      }
    };

    loadData();
  }, []);

  if (!employee) {
    return <h2>Loading...</h2>;
  }

  const sectionStyle = {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
    marginBottom: "20px",
  };

  const summaryCard = {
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
          marginBottom: "20px",
        }}
      >
        Employee Profile
      </h1>

      <div style={sectionStyle}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor:
                "#e5e7eb",
            }}
          />

          <div>
            <h2>
              {
                employee[
                  "Full Name"
                ]
              }
            </h2>

            <p>{employee.ID}</p>

            <p>
              {employee.Company}
            </p>

            <StatusBadge
              status={
                employee.Status
              }
            />
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div style={summaryCard}>
          <h3>Company</h3>
          <h2>
            {employee.Company}
          </h2>
        </div>

        <div style={summaryCard}>
          <h3>
            Passport Expiry
          </h3>
          <h2>
            {
              employee[
                "Passport Expiry"
              ]
            }
          </h2>
        </div>

        <div style={summaryCard}>
          <h3>
            Visa Expiry
          </h3>
          <h2>
            {
              employee[
                "Visa Expiry"
              ]
            }
          </h2>
        </div>

        <div style={summaryCard}>
          <h3>Status</h3>
          <h2>
            {employee.Status}
          </h2>
        </div>
      </div>

      <div style={sectionStyle}>
        <h2>
          Personal Information
        </h2>

        <p>
          <strong>Name:</strong>{" "}
          {
            employee[
              "Full Name"
            ]
          }
        </p>

        <p>
          <strong>
            First Name:
          </strong>{" "}
          {
            employee[
              "First Name"
            ]
          }
        </p>

        <p>
          <strong>
            Gender:
          </strong>{" "}
          {employee.Gender}
        </p>

        <p>
          <strong>
            Nationality:
          </strong>{" "}
          {
            employee.Nationality
          }
        </p>

        <p>
          <strong>
            Date of Birth:
          </strong>{" "}
          {
            employee[
              "Date of Birth"
            ]
          }
        </p>
      </div>

      <div style={sectionStyle}>
        <h2>
          Employment Information
        </h2>

        <p>
          <strong>
            Employee ID:
          </strong>{" "}
          {employee.ID}
        </p>

        <p>
          <strong>
            Company:
          </strong>{" "}
          {employee.Company}
        </p>

        <p>
          <strong>
            Date of Joining:
          </strong>{" "}
          {
            employee[
              "Date of Joining"
            ]
          }
        </p>

        <p>
          <strong>
            Status:
          </strong>{" "}
          {employee.Status}
        </p>
      </div>

      <div style={sectionStyle}>
        <h2>
          Passport Information
        </h2>

        <p>
          <strong>
            Passport Number:
          </strong>{" "}
          {
            employee[
              "Passport Number"
            ]
          }
        </p>

        <p>
          <strong>
            Passport Expiry:
          </strong>{" "}
          {
            employee[
              "Passport Expiry"
            ]
          }
        </p>
      </div>

      <div style={sectionStyle}>
        <h2>
          Visa Information
        </h2>

        <p>
          <strong>
            Visa/Aadhar:
          </strong>{" "}
          {
            employee[
              "Visa/Aadhar"
            ]
          }
        </p>

        <p>
          <strong>
            Visa Expiry:
          </strong>{" "}
          {
            employee[
              "Visa Expiry"
            ]
          }
        </p>

        <p>
          <strong>
            Status:
          </strong>{" "}
          <StatusBadge
            status={
              employee.Status
            }
          />
        </p>
      </div>
    </div>
  );
}

export default Profile;