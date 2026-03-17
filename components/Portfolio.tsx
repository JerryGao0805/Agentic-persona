"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "GenAI RAG Service",
    subtitle: "LangChain · pgvector · Spring Boot",
    description:
      "Production-grade Retrieval-Augmented Generation system indexing technical documentation with vector embeddings, reducing developer search time by 45%.",
    status: "production",
    color: "#7b2fff",
    tags: ["GenAI", "LangChain", "PostgreSQL", "pgvector", "Spring Boot"],
    metrics: ["45% faster search", "Production-deployed", "Full observability"],
  },
  {
    title: "FinTech Microservices Platform",
    subtitle: "Spring Boot · Kafka · GKE",
    description:
      "12+ microservices platform at HSBC processing 25k+ messages/sec with Kafka, GraphQL APIs, and full GitOps deployment on Google Kubernetes Engine.",
    status: "production",
    color: "#00d4ff",
    tags: ["Kafka", "GraphQL", "GKE", "Resilience4j", "Outbox Pattern"],
    metrics: ["25k+ msg/sec", "p95 < 120ms", "100% message delivery"],
  },
  {
    title: "BigQuery Data Migration",
    subtitle: "Python · Airflow · BigQuery",
    description:
      "End-to-end migration of 5TB+ multi-region financial datasets from Teradata to GCP BigQuery with automated ELT pipelines and 100% data accuracy.",
    status: "production",
    color: "#ff6b35",
    tags: ["BigQuery", "Apache Airflow", "Python", "ETL", "GCP"],
    metrics: ["5TB+ migrated", "70% less manual ops", "100% accuracy"],
  },
  {
    title: "Coming Soon",
    subtitle: "Open Source · Side Projects",
    description:
      "More projects in the works. Open source contributions, personal experiments with distributed systems, and GenAI tools coming to this portfolio.",
    status: "coming-soon",
    color: "#64748b",
    tags: ["OSS", "Distributed Systems", "GenAI", "Experiments"],
    metrics: [],
  },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  production: { label: "Production", color: "#00ff88" },
  "coming-soon": { label: "Coming Soon", color: "#64748b" },
};

export default function Portfolio() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      id="portfolio"
      style={{
        padding: "120px 1.5rem",
        position: "relative",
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
            // Portfolio
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Things I&apos;ve{" "}
            <span className="text-gradient">Shipped</span>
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
            Selected projects from enterprise production systems to personal experiments.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ textAlign: "center", marginTop: "60px" }}
        >
          <p style={{ color: "var(--muted)", marginBottom: "16px", fontSize: "14px" }}>
            More projects coming soon as I build in public.
          </p>
          <a
            href="https://www.linkedin.com/in/yanggao-04a1bb38a"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 24px",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "var(--text)",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 600,
              background: "rgba(255,255,255,0.04)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(0,212,255,0.3)";
              el.style.background = "rgba(0,212,255,0.06)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(255,255,255,0.1)";
              el.style.background = "rgba(255,255,255,0.04)";
            }}
          >
            Follow on LinkedIn ↗
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isComingSoon = project.status === "coming-soon";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass"
      style={{
        borderRadius: "16px",
        padding: "28px",
        border: `1px solid ${project.color}20`,
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: isComingSoon ? "default" : "pointer",
        opacity: isComingSoon ? 0.6 : 1,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
      whileHover={
        !isComingSoon
          ? {
              y: -4,
              boxShadow: `0 12px 40px ${project.color}20`,
            }
          : {}
      }
    >
      {/* Top accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, ${project.color}, transparent)`,
        }}
      />

      {/* Status */}
      <div style={{ marginBottom: "16px" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "3px 10px",
            borderRadius: "9999px",
            fontSize: "11px",
            fontWeight: 600,
            background: `${statusConfig[project.status].color}12`,
            border: `1px solid ${statusConfig[project.status].color}25`,
            color: statusConfig[project.status].color,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {project.status === "production" && (
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "#00ff88",
                boxShadow: "0 0 6px #00ff88",
                display: "inline-block",
              }}
            />
          )}
          {statusConfig[project.status].label}
        </span>
      </div>

      <h3
        style={{
          fontSize: "1.1rem",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          marginBottom: "4px",
        }}
      >
        {project.title}
      </h3>
      <p
        style={{
          fontSize: "12px",
          color: project.color,
          fontWeight: 600,
          letterSpacing: "0.05em",
          marginBottom: "12px",
        }}
      >
        {project.subtitle}
      </p>
      <p
        style={{
          color: "rgba(226,232,240,0.6)",
          fontSize: "0.87rem",
          lineHeight: 1.7,
          marginBottom: "16px",
          flex: 1,
        }}
      >
        {project.description}
      </p>

      {/* Metrics */}
      {project.metrics.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginBottom: "16px",
            padding: "12px",
            borderRadius: "8px",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {project.metrics.map((m) => (
            <span
              key={m}
              style={{
                fontSize: "11px",
                color: project.color,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span style={{ color: "var(--muted)" }}>✓</span> {m}
            </span>
          ))}
        </div>
      )}

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: "3px 8px",
              borderRadius: "4px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "var(--muted)",
              fontSize: "11px",
              fontWeight: 500,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
