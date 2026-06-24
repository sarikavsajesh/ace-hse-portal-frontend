function UserManagement() {
  return (
    <div>
      <h1>
        User Management
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div style={card}>
          <h3>
            Employee Users
          </h3>
          <p>
            Access employee
            accounts.
          </p>
        </div>

        <div style={card}>
          <h3>
            Management Users
          </h3>
          <p>
            Access management
            accounts.
          </p>
        </div>

        <div style={card}>
          <h3>
            Admin Users
          </h3>
          <p>
            Access admin
            accounts.
          </p>
        </div>
      </div>
    </div>
  );
}

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
};

export default UserManagement;