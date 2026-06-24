function StatusBadge({ status }) {
  const getBadgeStyle = () => {
    switch (status) {
      // Green
      case "Active":
      case "Approved":
      case "Uploaded":
      case "Resolved":
      case "Completed":
      case "Paid":
      case "Acknowledged":
      case "Closed":
        return {
          backgroundColor: "#dcfce7",
          color: "#166534",
        };

      // Yellow
      case "Pending":
      case "Under Review":
      case "Replacement Due":
      case "Submitted":
      case "In Progress":
        return {
          backgroundColor: "#fef3c7",
          color: "#92400e",
        };

      // Red
      case "Rejected":
      case "Expired":
      case "Inactive":
      case "Overdue":
      case "Open":
        return {
          backgroundColor: "#fee2e2",
          color: "#991b1b",
        };

      // Blue
      case "Issued":
      case "Scheduled":
      case "Processing":
        return {
          backgroundColor: "#dbeafe",
          color: "#1d4ed8",
        };

      default:
        return {
          backgroundColor: "#e5e7eb",
          color: "#374151",
        };
    }
  };

  return (
    <span
      style={{
        ...getBadgeStyle(),
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "600",
        display: "inline-block",
        minWidth: "90px",
        textAlign: "center",
      }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;