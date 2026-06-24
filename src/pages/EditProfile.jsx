function EditProfile() {
  const cardStyle = {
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
        Edit Profile
      </h1>

      <div
        style={{
          ...cardStyle,
          borderLeft:
            "5px solid #2563eb",
          marginBottom: "25px",
        }}
      >
        <h2>
          Employee Information
        </h2>

        <p
          style={{
            lineHeight: "1.8",
          }}
        >
          Employee profile
          information is currently
          managed by the HR
          department and synchronized
          from company records.
        </p>
      </div>

      <div
        style={{
          ...cardStyle,
          textAlign: "center",
          padding: "50px",
        }}
      >
        <div
          style={{
            fontSize: "60px",
            marginBottom: "15px",
          }}
        >
          👤
        </div>

        <h2>
          Profile Editing Coming
          Soon
        </h2>

        <p
          style={{
            color: "#6b7280",
            maxWidth: "600px",
            margin: "0 auto",
            lineHeight: "1.8",
          }}
        >
          Profile editing is
          currently disabled.
          Employee information is
          loaded directly from the HR
          database.
        </p>

        <button
          disabled
          style={{
            marginTop: "25px",
            backgroundColor:
              "#9ca3af",
            color: "white",
            border: "none",
            padding:
              "12px 24px",
            borderRadius:
              "8px",
            cursor:
              "not-allowed",
            fontWeight: "600",
          }}
        >
          Editing Disabled
        </button>
      </div>
    </div>
  );
}

export default EditProfile;