function Management() {
  const leadershipTeam = [
    {
      name: "Mr. CEO Name",
      title: "Chief Executive Officer (CEO)",
      email: "ceo@acehse.com",
      phone: "+971 XX XXX XXXX",
      description:
        "Provides strategic leadership and drives the overall vision and growth of ACE.",
    },
    {
      name: "Mr. GM Name",
      title: "General Manager",
      email: "gm@acehse.com",
      phone: "+971 XX XXX XXXX",
      description:
        "Oversees company operations, business performance and organizational effectiveness.",
    },
    {
      name: "Mr. Operations Manager",
      title: "Operations Manager",
      email: "operations@acehse.com",
      phone: "+971 XX XXX XXXX",
      description:
        "Responsible for project execution, workforce coordination and operational efficiency.",
    },
    {
      name: "Mr. HSE Manager",
      title: "HSE Manager",
      email: "hse@acehse.com",
      phone: "+971 XX XXX XXXX",
      description:
        "Leads Health, Safety & Environment initiatives and ensures regulatory compliance.",
    },
    {
      name: "Mr. Senior HSE Officer",
      title: "Senior HSE Officer",
      email: "seniorhse@acehse.com",
      phone: "+971 XX XXX XXXX",
      description:
        "Conducts inspections, training programs and supports implementation of HSE systems.",
    },
  ];

  const cardStyle = {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  };

  return (
    <div>
      <h1 style={{ marginBottom: "25px" }}>
        ACE Management Team
      </h1>

      {/* Management Statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3>Leadership Team</h3>
          <h2>5</h2>
        </div>

        <div style={cardStyle}>
          <h3>Total Employees</h3>
          <h2>120</h2>
        </div>

        <div style={cardStyle}>
          <h3>Active Projects</h3>
          <h2>15</h2>
        </div>

        <div style={cardStyle}>
          <h3>Safety Compliance</h3>
          <h2>98%</h2>
        </div>
      </div>

      {/* Leadership Team */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {leadershipTeam.map((member, index) => (
          <div
            key={index}
            style={{
              ...cardStyle,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                backgroundColor: "#e5e7eb",
                margin: "0 auto 15px",
              }}
            />

            <h3>{member.name}</h3>

            <p
              style={{
                color: "#1e3a8a",
                fontWeight: "600",
                marginBottom: "10px",
              }}
            >
              {member.title}
            </p>

            <p
              style={{
                color: "#6b7280",
                lineHeight: "1.6",
                marginBottom: "15px",
              }}
            >
              {member.description}
            </p>

            <div
              style={{
                fontSize: "14px",
                color: "#374151",
              }}
            >
              <p>📧 {member.email}</p>
              <p>📞 {member.phone}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Management Message */}
      <div
        style={{
          ...cardStyle,
          marginBottom: "25px",
        }}
      >
        <h2>Message from Management</h2>

        <p
          style={{
            marginTop: "15px",
            lineHeight: "1.8",
          }}
        >
          Safety is not merely a requirement at ACE;
          it is a fundamental value embedded in every
          aspect of our operations. Every employee has
          a responsibility to contribute towards a safe,
          healthy and productive workplace.
        </p>

        <p style={{ lineHeight: "1.8" }}>
          Together, we can achieve operational excellence
          while maintaining the highest standards of safety
          and environmental responsibility.
        </p>
      </div>

      {/* Vision & Mission */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        <div style={cardStyle}>
          <h2>Our Vision</h2>

          <p style={{ lineHeight: "1.8" }}>
            To be recognized as a leading organization
            delivering excellence through innovation,
            safety and sustainable growth.
          </p>
        </div>

        <div style={cardStyle}>
          <h2>Our Mission</h2>

          <p style={{ lineHeight: "1.8" }}>
            To provide high-quality services while
            protecting our people, environment and
            stakeholders through strong HSE practices.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        {[
          "Safety First",
          "Integrity",
          "Excellence",
          "Teamwork",
          "Innovation",
        ].map((value, index) => (
          <div key={index} style={cardStyle}>
            <h3>{value}</h3>
          </div>
        ))}
      </div>

      {/* HSE Commitment */}
      <div
        style={{
          ...cardStyle,
          marginBottom: "25px",
          borderLeft: "5px solid #16a34a",
        }}
      >
        <h2>HSE Commitment</h2>

        <p
          style={{
            lineHeight: "1.8",
            marginTop: "10px",
          }}
        >
          ACE is committed to achieving a Zero Harm
          workplace where every employee returns home
          safely every day. Safety remains our highest
          priority across all operations and projects.
        </p>
      </div>

      {/* Organization Structure */}
      <div style={cardStyle}>
        <h2>Organization Structure</h2>

        <pre
          style={{
            fontSize: "16px",
            lineHeight: "1.8",
            marginTop: "15px",
          }}
        >
{`CEO
 │
 ├── General Manager
 │      │
 │      └── Operations Manager
 │
 └── HSE Manager
        │
        └── Senior HSE Officer`}
        </pre>
      </div>
    </div>
  );
}

export default Management;