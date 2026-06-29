export default function Process() {
  const steps = [
    {
      title: "문의",
      desc: "디스코드를 통해 레이드 문의 및 일정 확인"
    },
    {
      title: "예약",
      desc: "가능 시간 확인 후 결제 & 예약 확정"
    },
    {
      title: "준비",
      desc: "파티 구성및 진행 준비 완료"
    },
    {
      title: "진행",
      desc: "전문 기사가 빠르고 안전하게 클리어 진행"
    }
  ];

  return (
    <section style={{
      padding: "140px 20px",
      textAlign: "center"
    }}>

      <h2 style={{
        fontSize: "46px",
        color: "#38bdf8",
        fontWeight: "bold"
      }}>
        PROCESS
      </h2>

      <p style={{
        color: "#9ca3af",
        marginTop: "10px"
      }}>
        간단한 4단계로 빠르게 진행됩니다
      </p>

      <div style={{
        marginTop: "70px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
      }}>

        {steps.map((item, i) => (
          <div
            key={i}
            style={{
              width: "260px",
              padding: "32px",
              borderRadius: "18px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 0 25px rgba(0,0,0,0.4)",
              textAlign: "left"
            }}
          >

            <div style={{
              color: "#38bdf8",
              fontSize: "18px",
              fontWeight: "bold"
            }}>
              {item.title}
            </div>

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