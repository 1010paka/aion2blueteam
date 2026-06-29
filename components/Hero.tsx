"use client";

import { useState } from "react";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section style={{
      minHeight: "95vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      position: "relative",
      overflow: "hidden"
    }}>

      <div style={{
        position: "absolute",
        width: "800px",
        height: "800px",
        background: "radial-gradient(circle, rgba(56,189,248,0.18), transparent 60%)",
        filter: "blur(120px)",
        top: "-250px",
        left: "50%",
        transform: "translateX(-50%)"
      }} />

      <div style={{ zIndex: 1, maxWidth: "900px", padding: "0 20px" }}>

        <h1 style={{
          fontSize: "82px",
          fontWeight: "bold",
          color: "#38bdf8",
          animation: "breathing 3s ease-in-out infinite"
        }}>
          BLUE TEAM
        </h1>

        <p style={{
          marginTop: "20px",
          fontSize: "24px",
          color: "#f3f4f6",
          fontWeight: 600
        }}>
          무스펠의 성배 전문 레이드 서비스
        </p>

        <p style={{
          marginTop: "12px",
          fontSize: "15px",
          color: "#9ca3af",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
          lineHeight: "1.7"
        }}>
          빠르고 안전한 전문 파티 운영을 기반으로 안정적인 클리어를 제공합니다
        </p>

        <div style={{
          marginTop: "45px",
          display: "flex",
          justifyContent: "center",
          gap: "14px"
        }}>

          <a
            className="glow-button"
            href="https://discord.gg/WKntU3EpBz"
            style={{
              padding: "16px 28px",
              background: "#38bdf8",
              color: "#000",
              borderRadius: "14px",
              fontWeight: "bold",
              textDecoration: "none",
              boxShadow: "0 0 30px rgba(56,189,248,0.35)"
            }}
          >
            디스코드 문의
          </a>

          <button
            className="glow-button"
            onClick={() => setOpen(true)}
            style={{
              padding: "16px 28px",
              border: "1px solid rgba(56,189,248,0.5)",
              background: "transparent",
              color: "#38bdf8",
              borderRadius: "14px",
              cursor: "pointer"
            }}
          >
            가격 확인
          </button>

        </div>

      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
            animation: "fadeIn 0.2s ease"
          }}
        >
          <img
            src="/price.png"
            alt="price"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "14px",
              boxShadow: "0 0 50px rgba(0,0,0,0.6)",
              animation: "popIn 0.25s ease"
            }}
          />
        </div>
      )}

    </section>
  );
}