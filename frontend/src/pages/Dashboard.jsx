
import DashboardLayout from "../components/dashboard/DashboardLayout";

const colors = {
  text: "#171D19",
  muted: "#737D76",
  white: "#FFFFFF",
  border: "#E3E9E5",
  green: "#087443",
  lightGreen: "#EAF5EE",
};

function Dashboard() {
  return (
    <DashboardLayout>
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "36px 32px",
          boxSizing: "border-box",
        }}
      >
        {/* Dashboard heading */}
        <div style={{ marginBottom: 30 }}>
          <h1
            style={{
              margin: 0,
              color: colors.text,
              fontFamily: "'Manrope Variable', sans-serif",
              fontSize: 28,
              fontWeight: 750,
              letterSpacing: "-0.8px",
            }}
          >
            Overview
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              color: colors.muted,
              fontSize: 14,
            }}
          >
            Welcome to your BotWise workspace.
          </p>
        </div>

        {/* Overview cards - temporary placeholders */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 18,
          }}
        >
          {[
            { title: "Total AI Agents", value: "—" },
            { title: "Total Conversations", value: "—" },
            { title: "Knowledge Sources", value: "—" },
            { title: "Team Members", value: "—" },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                padding: 22,
                border: `1px solid ${colors.border}`,
                borderRadius: 12,
                background: colors.white,
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: colors.muted,
                  fontSize: 13,
                }}
              >
                {item.title}
              </p>

              <h2
                style={{
                  margin: "15px 0 0",
                  color: colors.text,
                  fontFamily: "'Manrope Variable', sans-serif",
                  fontSize: 27,
                  fontWeight: 700,
                }}
              >
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Main overview content placeholder */}
        <section
          style={{
            minHeight: 300,
            marginTop: 22,
            padding: 25,
            border: `1px solid ${colors.border}`,
            borderRadius: 12,
            background: colors.white,
          }}
        >
          <h2
            style={{
              margin: 0,
              color: colors.text,
              fontFamily: "'Manrope Variable', sans-serif",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Workspace activity
          </h2>

          <div
            style={{
              minHeight: 230,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              color: colors.muted,
              fontSize: 14,
            }}
          >
            Your workspace activity will appear here.
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
