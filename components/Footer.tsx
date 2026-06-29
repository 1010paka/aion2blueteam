export default function Footer() {
  return (
    <footer style={{
      padding: "80px 20px",
      textAlign: "center",
      color: "#666",
      borderTop: "1px solid rgba(255,255,255,0.08)",
      marginTop: "80px"
    }}>

      <div style={{
        fontSize: "18px",
        color: "#38bdf8",
        fontWeight: "bold"
      }}>
        BLUE TEAM
      </div>

      <p style={{
        marginTop: "10px",
        fontSize: "13px"
      }}>
        무스펠의 성배 전문 레이드 서비스
      </p>

      <p style={{
        marginTop: "20px",
        fontSize: "12px",
        color: "#444"
      }}>
        © 2026 Blue Team. All rights reserved.
      </p>

    </footer>
  );
}