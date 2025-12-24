// templates/SidebarPdfTemplate.jsx
export default function SidebarPdfTemplate({ data, user }) {
  return (
    <div
      className="font-sans text-sm"
      style={{
        width: "794px",        // A4 @ 96 DPI
        backgroundColor: "#ffffff",
        color: "#111827",
      }}
    >
      {/* NO FLEX */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          <tr>
            {/* LEFT COLUMN */}
            <td
              style={{
                width: "32%",
                verticalAlign: "top",
                padding: "24px",
                backgroundColor: "#f3f4f6",
              }}
            >
              <h1 style={{ fontSize: "20px", fontWeight: "700" }}>
                {user?.name}
              </h1>
              <p style={{ fontStyle: "italic", marginBottom: "16px" }}>
                {user?.title}
              </p>

              <p>{user?.email}</p>
              <p>{user?.phone}</p>

              <h3 style={{ marginTop: "16px", fontWeight: "600" }}>Skills</h3>
              {data.skills?.map((s, i) => (
                <p key={i}>{s}</p>
              ))}
            </td>

            {/* RIGHT COLUMN */}
            <td style={{ width: "68%", padding: "24px" }}>
              <h2 style={{ fontWeight: "700" }}>Professional Summary</h2>
              {data.summary?.map((l, i) => (
                <p key={i}>{l}</p>
              ))}

              <h2 style={{ marginTop: "16px", fontWeight: "700" }}>
                Work Experience
              </h2>
              {/* reuse your experience rendering logic */}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
