"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "25k+", label: "Msgs/Sec Throughput" },
  { value: "98.5%", label: "Deployment Success" },
  { value: "45min→12", label: "MTTR Reduction" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "120px 1.5rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
        className="about-grid"
      >
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>
            // About Me
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: "1.5rem",
            }}
          >
            Engineering Systems
            <br />
            <span className="text-gradient">That Actually Scale</span>
          </h2>
          <p
            style={{
              color: "rgba(226,232,240,0.65)",
              lineHeight: 1.9,
              fontSize: "1rem",
              marginBottom: "1.2rem",
            }}
          >
            I&apos;m a Software Engineer with 4+ years building high-throughput distributed
            systems in global financial and technology enterprises. My work spans cloud-native
            microservices, event-driven architectures, and GenAI-powered developer tooling.
          </p>
          <p
            style={{
              color: "rgba(226,232,240,0.65)",
              lineHeight: 1.9,
              fontSize: "1rem",
              marginBottom: "2rem",
            }}
          >
            Previously at <strong style={{ color: "var(--text)" }}>HSBC</strong> (Hong Kong)
            building mission-critical financial data platforms, and at{" "}
            <strong style={{ color: "var(--text)" }}>Innovation AI</strong> (San Jose)
            shipping GenAI RAG systems. Currently deepening my foundations in an
            M.S. Computer Science at{" "}
            <strong style={{ color: "var(--text)" }}>Stevens Institute of Technology</strong>.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="https://www.linkedin.com/in/yanggao-04a1bb38a"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 20px",
                borderRadius: "6px",
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
                color: "var(--cyan)",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(0,212,255,0.15)";
                el.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(0,212,255,0.08)";
                el.style.transform = "translateY(0)";
              }}
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:yanggao0805@gmail.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 20px",
                borderRadius: "6px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text)",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255,255,255,0.25)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              yanggao0805@gmail.com
            </a>
          </div>
        </motion.div>

        {/* Right — Stats */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass gradient-border"
              style={{
                padding: "28px 24px",
                borderRadius: "12px",
                textAlign: "center",
                cursor: "default",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  marginBottom: "6px",
                }}
                className="text-gradient"
              >
                {s.value}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                {s.label}
              </div>
            </motion.div>
          ))}

          {/* Location card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="glass"
            style={{
              padding: "24px",
              borderRadius: "12px",
              gridColumn: "span 2",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span style={{ fontSize: "24px" }}>📍</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: "14px" }}>Jersey City, NJ</div>
              <div style={{ color: "var(--muted)", fontSize: "12px", marginTop: "2px" }}>
                Open to Remote & On-site opportunities
              </div>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: "9999px",
                  background: "rgba(0,255,136,0.1)",
                  border: "1px solid rgba(0,255,136,0.2)",
                  color: "#00ff88",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                }}
              >
                Open to Work
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
