"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    name: "Cloud & Infrastructure",
    icon: "☁️",
    color: "#00d4ff",
    skills: ["GCP", "Kubernetes (GKE)", "Docker", "Helm", "ArgoCD", "Terraform"],
  },
  {
    name: "Backend & APIs",
    icon: "⚙️",
    color: "#7b2fff",
    skills: ["Spring Boot 3", "Java", "REST", "GraphQL", "gRPC", "OpenAPI"],
  },
  {
    name: "Messaging & Streams",
    icon: "⚡",
    color: "#ff6b35",
    skills: ["Apache Kafka", "Outbox Pattern", "Idempotent Consumers", "Event Sourcing"],
  },
  {
    name: "GenAI & ML",
    icon: "🤖",
    color: "#00ff88",
    skills: ["LangChain", "RAG", "pgvector", "OpenAI API", "Prompt Engineering"],
  },
  {
    name: "Data & Storage",
    icon: "🗄️",
    color: "#ffd700",
    skills: ["BigQuery", "PostgreSQL", "Redis", "Apache Airflow", "ETL/ELT", "Teradata"],
  },
  {
    name: "Observability & Security",
    icon: "🔍",
    color: "#ff4f8b",
    skills: ["OpenTelemetry", "Prometheus", "Grafana", "mTLS", "OAuth 2.0 / JWT", "SLOs"],
  },
  {
    name: "DevOps & CI/CD",
    icon: "🚀",
    color: "#00d4ff",
    skills: ["Jenkins", "GitHub Actions", "GitOps", "Blue/Green", "Canary Deploy", "Google Jib"],
  },
  {
    name: "Testing & Quality",
    icon: "✅",
    color: "#7b2fff",
    skills: ["Testcontainers", "Spring Cloud Contract", "JUnit 5", "Mockito", "85%+ Coverage"],
  },
];

export default function Skills() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      id="skills"
      style={{
        padding: "120px 1.5rem",
        position: "relative",
        background: "linear-gradient(180deg, transparent, rgba(0,212,255,0.02) 50%, transparent)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>
            // Tech Stack
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Tools of the{" "}
            <span className="text-gradient">Trade</span>
          </h2>
          <p
            style={{
              color: "var(--muted)",
              marginTop: "1rem",
              fontSize: "1rem",
              maxWidth: "500px",
              margin: "1rem auto 0",
            }}
          >
            Technologies I use to build scalable, observable, and secure systems.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {categories.map((cat, catIdx) => (
            <SkillCard key={cat.name} cat={cat} catIdx={catIdx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  cat,
  catIdx,
}: {
  cat: (typeof categories)[0];
  catIdx: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: catIdx * 0.07 }}
      className="glass"
      style={{
        borderRadius: "16px",
        padding: "24px",
        border: `1px solid ${cat.color}18`,
        transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
      whileHover={{
        y: -4,
        borderColor: `${cat.color}40`,
        boxShadow: `0 8px 30px ${cat.color}18`,
      }}
    >
      {/* Top accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, ${cat.color}, transparent)`,
        }}
      />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
        <span style={{ fontSize: "20px" }}>{cat.icon}</span>
        <span
          style={{
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: cat.color,
          }}
        >
          {cat.name}
        </span>
      </div>

      {/* Skills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {cat.skills.map((skill) => (
          <span
            key={skill}
            style={{
              padding: "4px 10px",
              borderRadius: "6px",
              background: `${cat.color}10`,
              border: `1px solid ${cat.color}20`,
              color: "var(--text)",
              fontSize: "12px",
              fontWeight: 500,
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = `${cat.color}22`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = `${cat.color}10`;
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
