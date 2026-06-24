import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f3f4f6",
        padding: "20px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <div
          style={{
            fontSize: "80px",
            fontWeight: "bold",
            color: "#1e3a8a",
          }}
        >
          404
        </div>

        <h1
          style={{
            marginBottom: "10px",
          }}
        >
          Page Not Found
        </h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "25px",
            lineHeight: "1.6",
          }}
        >
          The page you are looking for does not exist
          or may have been moved within the ACE HSE
          Portal.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            backgroundColor: "#1e3a8a",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
}

export default NotFound;