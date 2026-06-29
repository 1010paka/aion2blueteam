export default function Navbar() {
  return (
    <div style={{
      position: "sticky",
      top: 0,
      zIndex: 100,
      padding: "18px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "rgba(0,0,0,0.6)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(255,255,255,0.08)"
    }}>

      <div style={{ color: "#38bdf8", fontWeight: "bold" }}>
        BLUE TEAM
      </div>

      <div style={{
        display: "flex",
        gap: "20px",
        color: "#aaa",
        fontSize: "14px"
      }}>
        <a href="#price" style={{ color: "#aaa", textDecoration: "none" }}>PRICE</a>
        <a href="#process" style={{ color: "#aaa", textDecoration: "none" }}>PROCESS</a>
        <a href="#faq" style={{ color: "#aaa", textDecoration: "none" }}>FAQ</a>
      </div>

      <a
        href="https://discord.gg/WKntU3EpBz"
        style={{
          padding: "10px 16px",
          background: "#38bdf8",
          color: "#000",
          borderRadius: "10px",
          fontWeight: "bold",
          textDecoration: "none",
          boxShadow: "0 0 20px rgba(56,189,248,0.4)"
        }}
      >
        문의하기
      </a>

    </div>
  );
}