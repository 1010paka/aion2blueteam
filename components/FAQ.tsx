"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const data = [
    {
      q: "Q. 진행 시간은 얼마나 걸리나요?",
      a: "레이드 입장 후 클리어까지 평균 30~40분 정도 소요됩니다. 로그인, 세팅 준비 시간을 포함 시 총 1시간 정도 소요됩니다."
    },
    {
      q: "Q. 예약은 어떻게 하나요?",
      a: "디스코드 서버의 예약-티켓 채널에 티켓생성 버튼을 눌러주시면 빠른 응대가 가능합니다."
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
        FAQ
      </h2>

      <div style={{
        marginTop: "60px",
        maxWidth: "750px",
        marginLeft: "auto",
        marginRight: "auto"
      }}>

        {data.map((item, i) => {
          const open = openIndex === i;

          return (
            <div
              key={i}
              style={{
                marginBottom: "14px",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                overflow: "hidden",
                background: "#0a0a0a",
                cursor: "pointer"
              }}
            >

              <div
                onClick={() => setOpenIndex(open ? null : i)}
                style={{
                  padding: "20px",
                  textAlign: "left",
                  fontWeight: "bold",
                  color: "#fff"
                }}
              >
                {item.q}
              </div>

              <div style={{
                maxHeight: open ? "200px" : "0px",
                overflow: "hidden",
                transition: "0.3s",
                padding: open ? "0 20px 20px 20px" : "0 20px",
                color: "#9ca3af",
                fontSize: "14px",
                lineHeight: "1.6",
                textAlign: "left"
              }}>
                {item.a}
              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}