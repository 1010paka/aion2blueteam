export default function Pricing() {
  const cards = [
    {
      title: "단판",
      desc: "2판 가격의 80%",
      highlight: false
    },
    {
      title: "2판",
      desc: "전투력, 클래스 별 상이. 가격표 문의",
      highlight: true
    }
  ];

  return (
    <section style={{ padding: "140px 20px", textAlign: "center" }}>

      <h2 style={{
        fontSize: "46px",
        color: "#38bdf8",
        fontWeight: "bold"
      }}>
        PRICE
      </h2>

      <p style={{ color: "#9ca3af", marginTop: "10px" }}>
        투명하고 명확한 기준으로 운영됩니다
      </p>

      <div style={{
        marginTop: "70px",
        display: "flex",
        justifyContent: "center",
        gap: "28px",
        flexWrap: "wrap"
      }}>

        {cards.map((item, i) => (
          <div
            key={i}
            className="card-hover"
            style={{
              width: "300px",
              padding: "40px",
              borderRadius: "20px",
              background: item.highlight
                ? "rgba(56,189,248,0.08)"
                : "rgba(255,255,255,0.03)",
              border: item.highlight
                ? "1px solid #38bdf8"
                : "1px solid rgba(255,255,255,0.08)",
              boxShadow: item.highlight
                ? "0 0 50px rgba(56,189,248,0.25)"
                : "0 0 20px rgba(0,0,0,0.5)"
            }}
          >

            <h3 style={{ fontSize: "24px", color: "#38bdf8" }}>
              {item.title}
            </h3>

            <p style={{
              marginTop: "12px",
              color: "#9ca3af",
              fontSize: "14px",
              lineHeight: "1.6"
            }}>
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}