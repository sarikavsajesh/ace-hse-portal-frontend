import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadExcel } from "../data/excelService";

function Login() {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!employeeId || !password) {
      alert("Please enter Employee ID and Password");
      return;
    }

    setLoading(true);

    try {
      const loginId = employeeId.trim().toUpperCase();

      // ==========================
      // ADMIN TEST ACCOUNT
      // ==========================
      if (loginId === "ADM") {
        if (password !== "123456") {
          alert("Invalid Password");
          setLoading(false);
          return;
        }

        localStorage.setItem("employeeId", "ADM");
        localStorage.setItem("employeeName", "Administrator");
        localStorage.setItem("userRole", "admin");

        navigate("/admin-dashboard");
        return;
      }

      // ==========================
      // MANAGEMENT TEST ACCOUNT
      // ==========================
      if (loginId === "MAN") {
        if (password !== "123456") {
          alert("Invalid Password");
          setLoading(false);
          return;
        }

        localStorage.setItem("employeeId", "MAN");
        localStorage.setItem("employeeName", "Management User");
        localStorage.setItem("userRole", "management");

        navigate("/management-dashboard");
        return;
      }

      // ==========================
      // EMPLOYEE LOGIN
      // ==========================
      const employees = await loadExcel(
        "/Employee.xlsx",
        0
      );

      const employee = employees.find(
        (emp) =>
          String(emp.ID || "")
            .trim()
            .toUpperCase() === loginId
      );

      if (!employee) {
        alert("Employee ID not found");
        setLoading(false);
        return;
      }

      if (password !== "123456") {
        alert("Invalid Password");
        setLoading(false);
        return;
      }

      localStorage.setItem(
        "employeeId",
        String(employee.ID)
      );

      localStorage.setItem(
        "employeeName",
        employee["Full Name"] || "Employee"
      );

      localStorage.setItem(
        "userRole",
        "employee"
      );

      localStorage.setItem(
        "employeeData",
        JSON.stringify(employee)
      );

      if (rememberMe) {
        localStorage.setItem(
          "rememberMe",
          "true"
        );
      }

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Failed to load employee data");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "450px",
          padding: "35px",
          borderRadius: "12px",
          backgroundColor: "white",
          boxShadow:
            "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          <img
            src="/ace.jpg"
            alt="ACE Logo"
            style={{
              height: "100px",
              width: "auto",
              marginBottom: "10px",
            }}
          />

          <h2
            style={{
              color: "#1e3a8a",
              marginBottom: "5px",
            }}
          >
            ACE HSE PORTAL
          </h2>

          <p
            style={{
              color: "#6b7280",
              margin: 0,
            }}
          >
            Employee Management System
          </p>
        </div>

        <input
          type="text"
          placeholder="Employee ID"
          value={employeeId}
          onChange={(e) =>
            setEmployeeId(
              e.target.value.toUpperCase()
            )
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            boxSizing: "border-box",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
          }}
        />

        <div
          style={{
            position: "relative",
            marginBottom: "15px",
          }}
        >
          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "12px",
              boxSizing: "border-box",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
            }}
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform:
                "translateY(-50%)",
              border: "none",
              background: "none",
              cursor: "pointer",
            }}
          >
            {showPassword
              ? "🙈"
              : "👁️"}
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            marginBottom: "20px",
            fontSize: "14px",
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) =>
                setRememberMe(
                  e.target.checked
                )
              }
            />{" "}
            Remember Me
          </label>

          <button
            type="button"
            onClick={() =>
              alert(
                "Contact HR Administrator"
              )
            }
            style={{
              border: "none",
              background: "none",
              color: "#2563eb",
              cursor: "pointer",
            }}
          >
            Forgot Password?
          </button>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#1e3a8a",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            marginBottom: "20px",
          }}
        >
          {loading
            ? "Logging In..."
            : "Login"}
        </button>

        <div
          style={{
            backgroundColor: "#f9fafb",
            padding: "15px",
            borderRadius: "8px",
            border:
              "1px solid #e5e7eb",
            fontSize: "14px",
          }}
        >
          <h4
            style={{
              marginTop: 0,
              marginBottom: "10px",
            }}
          >
            Login Information
          </h4>

          <p>
            Employees can log in using
            their Employee ID from
            Employee.xlsx
          </p>

          <p>
            <strong>
              Admin Test:
            </strong>{" "}
            ADM
          </p>

          <p>
            <strong>
              Management Test:
            </strong>{" "}
            MAN
          </p>

          <p
            style={{
              marginBottom: 0,
            }}
          >
            <strong>
              Password:
            </strong>{" "}
            123456
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;