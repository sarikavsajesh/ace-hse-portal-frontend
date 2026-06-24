function DashboardCard({
  title,
  value,
  icon,
  subtitle,
}) {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        transition: "0.2s",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <h3
          style={{
            margin: 0,
            color: "#6b7280",
            fontSize: "15px",
          }}
        >
          {title}
        </h3>

        <span
          style={{
            fontSize: "24px",
          }}
        >
          {icon}
        </span>
      </div>

      <h2
        style={{
          margin: 0,
          color: "#1e3a8a",
          fontSize: "28px",
        }}
      >
        {value}
      </h2>

      {subtitle && (
        <p
          style={{
            marginTop: "10px",
            color: "#6b7280",
            fontSize: "13px",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default DashboardCard;