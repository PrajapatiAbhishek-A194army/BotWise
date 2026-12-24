
const colors = {
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  lightGreen: "#EAF5EE",
  green: "#087443",
};

function WorkspaceSelector({ company, collapsed = false }) {
  const companyName = company?.companyName || "Your company";

  // Use the first letter of the company name as its identity mark.
  const companyInitial = companyName.charAt(0).toUpperCase();

  if (collapsed) {
    return (
      <div
        title={companyName}
        style={{
          width: "42px",
          height: "42px",
          margin: "0 auto",
          borderRadius: "10px",
          background: colors.lightGreen,
          color: colors.green,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "'Manrope Variable', sans-serif",
        }}
      >
        {companyInitial}
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "58px",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: "11px",
        padding: "9px 10px",
        border: `1px solid ${colors.border}`,
        borderRadius: "9px",
        background: "#FFFFFF",
      }}
    >
      <div
        style={{
          width: "36px",
          height: "36px",
          flexShrink: 0,
          borderRadius: "8px",
          background: colors.lightGreen,
          color: colors.green,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "15px",
          fontWeight: 700,
          fontFamily: "'Manrope Variable', sans-serif",
        }}
      >
        {companyInitial}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          title={companyName}
          style={{
            margin: 0,
            color: colors.text,
            fontSize: "13px",
            fontWeight: 650,
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          {companyName}
        </p>

        <p
          style={{
            margin: "3px 0 0",
            color: colors.muted,
            fontSize: "11px",
          }}
        >
          Company workspace
        </p>
      </div>
    </div>
  );
}

export default WorkspaceSelector;
