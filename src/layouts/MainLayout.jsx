import { Outlet, NavLink, useNavigate } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  display: "block",
  padding: "12px",
  marginBottom: "8px",
  textDecoration: "none",
  borderRadius: "8px",
  color: isActive ? "white" : "#111827",
  backgroundColor: isActive
    ? "#1e3a8a"
    : "transparent",
  fontWeight: "500",
  transition: "0.2s",
});

function MainLayout() {
  const navigate = useNavigate();

  const role =
    localStorage.getItem("userRole") ||
    "employee";

  const employeeName =
    localStorage.getItem(
      "employeeName"
    ) || "Employee";

  const employeeId =
    localStorage.getItem(
      "employeeId"
    ) || "";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      {/* Header */}
      <header
        style={{
          backgroundColor: "#1e3a8a",
          color: "white",
          padding: "15px 25px",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <img
              src="/ace.jpg"
              alt="ACE Logo"
              style={{
                height: "55px",
                backgroundColor: "white",
                padding: "4px",
                borderRadius: "8px",
              }}
            />

            <div>
              <h2 style={{ margin: 0 }}>
                ACE HSE PORTAL
              </h2>

              <small
                style={{
                  opacity: 0.8,
                  fontSize: "12px",
                }}
              >
                Health, Safety & Employee
                Management System
              </small>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <div
              style={{
                textAlign: "right",
              }}
            >
              <div>
                Welcome, {employeeName}
              </div>

              <small
                style={{
                  opacity: 0.8,
                }}
              >
                {employeeId}
              </small>
            </div>

            <button
              onClick={handleLogout}
              style={{
                padding: "8px 14px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <div
        style={{
          display: "flex",
        }}
      >
        {/* Sidebar */}
        <aside
          style={{
            width: "260px",
            minHeight: "100vh",
            backgroundColor:
              "#f3f4f6",
            padding: "20px",
            borderRight:
              "1px solid #e5e7eb",
          }}
        >
          {/* User Card */}
          <div
            style={{
              backgroundColor:
                "white",
              padding: "15px",
              borderRadius:
                "10px",
              marginBottom:
                "20px",
              boxShadow:
                "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                textAlign: "center",
                marginBottom: "15px",
              }}
            >
              <img
                src="/ace.jpg"
                alt="ACE Logo"
                style={{
                  width: "90px",
                  height: "auto",
                }}
              />
            </div>

            <h4
              style={{
                margin: 0,
                marginBottom: "5px",
              }}
            >
              👤 {employeeName}
            </h4>

            <small
              style={{
                color: "#6b7280",
                display: "block",
                marginBottom: "5px",
              }}
            >
              {employeeId}
            </small>

            <small
              style={{
                color: "#6b7280",
              }}
            >
              {role.toUpperCase()}
            </small>
          </div>

          <h3
            style={{
              marginBottom: "20px",
            }}
          >
            Navigation
          </h3>

          {/* Employee Module */}
          {role === "employee" && (
            <>
              <div
                style={{
                  marginBottom: "10px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  color: "#6b7280",
                  textTransform:
                    "uppercase",
                }}
              >
                Employee Module
              </div>

              <NavLink
  to="/dashboard"
  style={linkStyle}
>
  🏠 Dashboard
</NavLink>

<NavLink
  to="/profile"
  style={linkStyle}
>
  👤 Profile
</NavLink>

<NavLink
  to="/documents"
  style={linkStyle}
>
  📄 Documents
</NavLink>

<NavLink
  to="/ppe"
  style={linkStyle}
>
  🦺 PPE
</NavLink>

<NavLink
  to="/safety-violations"
  style={linkStyle}
>
  ⚠️ Safety Violations
</NavLink>
            </>
          )}

          {/* Management Module */}
          {role === "management" && (
            <>
              <div
                style={{
                  marginTop: "20px",
                  marginBottom: "10px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  color: "#6b7280",
                  textTransform:
                    "uppercase",
                }}
              >
                Management Module
              </div>

              <NavLink
                to="/management-dashboard"
                style={linkStyle}
              >
                📊 Dashboard
              </NavLink>


              <NavLink
                to="/ppe-monitoring"
                style={linkStyle}
              >
                🦺 PPE Monitoring
              </NavLink>
<NavLink
  to="/violation-monitoring"
  style={linkStyle}
>
  ⚠️ Violation Monitoring
</NavLink>
              <NavLink
                to="/passport-visa-tracker"
                style={linkStyle}
              >
                🛂 Passport / Visa Tracker
              </NavLink>

              <NavLink
  to="/employee-directory"
  style={linkStyle}
>
  👥 Employee Directory
</NavLink>
            </>
          )}

          {/* Admin Module */}
{role === "admin" && (
  <>
    <div
      style={{
        marginTop: "20px",
        marginBottom: "10px",
        fontSize: "12px",
        fontWeight: "bold",
        color: "#6b7280",
        textTransform: "uppercase",
      }}
    >
      Admin Module
    </div>

    <NavLink
      to="/admin-dashboard"
      style={linkStyle}
    >
      ⚙️ Admin Dashboard
    </NavLink>

    <NavLink
      to="/employee-management"
      style={linkStyle}
    >
      👥 Employee Management
    </NavLink>

    <NavLink
      to="/ppe-management"
      style={linkStyle}
    >
      🦺 PPE Management
    </NavLink>

    <NavLink
      to="/user-management"
      style={linkStyle}
    >
      👤 User Management
    </NavLink>
<NavLink
  to="/violation-management"
  style={linkStyle}
>
  ⚠️ Violation Management
</NavLink>
    <NavLink
      to="/reports"
      style={linkStyle}
    >
      📊 Reports
    </NavLink>
  </>
  
)}
          {/* Footer */}
          <div
            style={{
              marginTop: "40px",
              paddingTop: "15px",
              borderTop:
                "1px solid #d1d5db",
              fontSize: "12px",
              color: "#6b7280",
            }}
          >
            ACE HSE Portal
            <br />
            Version 1.0
          </div>
        </aside>

        {/* Main Content */}
        <main
          style={{
            flex: 1,
            padding: "25px",
            backgroundColor:
              "#f9fafb",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;