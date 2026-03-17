"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const jobs = [
  {
    company: "Innovation AI",
    role: "Software Engineer",
    period: "Oct 2025 – Nov 2025",
    location: "San Jose, CA",
    type: "AI / Startup",
    color: "#7b2fff",
    highlights: [
      "Built GenAI RAG service (LangChain + pgvector), cutting developer info-finding time by 45%",
      "Hardened Spring Boot 3 REST microservices with OpenAPI/Swagger — boosted API adoption 30%",
      "Integrated OpenTelemetry + Prometheus/Grafana, reducing MTTR from 45 → 12 minutes",
      "Deployed to GKE via GitOps (ArgoCD + Helm), achieving 6+ releases/week at 98.5% success",
      "Secured architecture with mTLS + OAuth 2.0/JWT, passing all security penetration tests",
    ],
    tags: ["LangChain", "pgvector", "Spring Boot 3", "GKE", "ArgoCD", "Helm", "OpenTelemetry", "OAuth 2.0"],
  },
  {
    company: "HSBC",
    role: "Software Engineer — Microservices",
    period: "Mar 2022 – Apr 2024",
    location: "Hong Kong SAR",
    type: "Enterprise / FinTech",
    color: "#00d4ff",
    highlights: [
      "Architected 12+ Spring Boot microservices on GCP GKE with Kafka — cut data availability from 24h to <1h",
      "Designed REST + GraphQL APIs with schema-versioned contracts, boosting cross-team adoption 30%",
      "Implemented Outbox Pattern for 100% reliable message processing at 25k+ messages/sec",
      "Applied Resilience4j circuit breaking — p95 API latency consistently <120ms for 300+ users",
      "Shipped CI/CD via Jenkins/GitHub Actions + Helm (Blue/Green/Canary), 10x deployment frequency",
      "Achieved 85%+ test coverage with Spring Cloud Contract + Testcontainers, reducing defects 60%",
    ],
    tags: ["Spring Boot", "Kafka", "GKE", "GraphQL", "Resilience4j", "Jenkins", "Testcontainers"],
  },
  {
    company: "HSBC",
    role: "Software Engineer — Data Platform",
    period: "Jul 2020 – Mar 2022",
    location: "Hong Kong SAR",
    type: "Enterprise / FinTech",
    color: "#ff6b35",
    highlights: [
      "Migrated 5TB+ multi-region financial datasets from Teradata to BigQuery with 100% accuracy",
      "Designed automated ELT pipelines with Python, SQL, and Apache Airflow — cut manual ops time 70%",
      "Implemented BigQuery time-based partitioning and clustering, reducing query compute costs ~20%",
      "Built multi-tier caching (Caffeine + Redis) for critical dashboards, improving p95 latency by 40%",
    ],
    tags: ["BigQuery", "Apache Airflow", "Python", "SQL", "Redis", "Caffeine", "ETL"],
  },
];

const education = {
  institution: "Stevens Institute of Technology",
  degree: "M.S. Computer Science",
  period: "Jul 2024 – Dec 2026",
  location: "Hoboken, NJ",
};

function JobCard({ job, index }: { job: typeof jobs[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      style={{ position: "relative", paddingLeft: "40px" }}
    >
      {/* Timeline dot */}
      <div
        style={{
          position: "absolute",
          left: "-9px",
          top: "28px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: job.color,
          boxShadow: `0 0 12px ${job.color}88, 0 0 30px ${job.color}33`,
          border: "3px solid var(--bg)",
          zIndex: 1,
        }}
      />

      <div
        className="glass gradient-border"
        style={{
          borderRadius: "16px",
          padding: "28px 32px",
          position: "relative",
          overflow: "hidden",
          transition: "transform 0.2s",
          cursor: "default",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        }}
      >
        {/* Color accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: `linear-gradient(90deg, ${job.color}, transparent)`,
          }}
        />

        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "12px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: job.color,
                fontWeight: 600,
                marginBottom: "4px",
              }}
            >
              {job.type}
            </div>
            <h3
              style={{
                fontSize: "1.3rem",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              {job.company}
            </h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                fontWeight: 500,
                marginTop: "2px",
              }}
            >
              {job.role}
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                padding: "4px 12px",
                borderRadius: "6px",
                background: `${job.color}18`,
                border: `1px solid ${job.color}30`,
                color: job.color,
                fontSize: "12px",
                fontWeight: 600,
                marginBottom: "4px",
                display: "inline-block",
              }}
            >
              {job.period}
            </div>
            <div
              style={{
                color: "var(--muted)",
                fontSize: "12px",
                textAlign: "right",
              }}
            >
              {job.location}
            </div>
          </div>
        </div>

        {/* Highlights */}
        <ul style={{ listStyle: "none", marginBottom: "20px" }}>
          {job.highlights.map((h, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: "10px",
                color: "rgba(226,232,240,0.7)",
                fontSize: "0.88rem",
                lineHeight: 1.7,
                marginBottom: "6px",
              }}
            >
              <span style={{ color: job.color, flexShrink: 0, marginTop: "1px" }}>▸</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {job.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "3px 10px",
                borderRadius: "4px",
                background: `${job.color}12`,
                border: `1px solid ${job.color}22`,
                color: job.color,
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.03em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Journey() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const eduRef = useRef(null);
  const eduInView = useInView(eduRef, { once: true, margin: "-80px" });

  return (
    <section
      id="journey"
      style={{
        padding: "120px 1.5rem",
        position: "relative",
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(123,47,255,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>
            // Career Journey
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Where I&apos;ve{" "}
            <span className="text-gradient">Built Things</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              bottom: "0",
              width: "1px",
              background: "linear-gradient(180deg, var(--cyan), var(--purple), var(--orange), transparent)",
              opacity: 0.3,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {jobs.map((job, i) => (
              <JobCard key={`${job.company}-${i}`} job={job} index={i} />
            ))}

            {/* Education */}
            <motion.div
              ref={eduRef}
              initial={{ opacity: 0, y: 30 }}
              animate={eduInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              style={{ position: "relative", paddingLeft: "40px" }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "-9px",
                  top: "28px",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background: "#00ff88",
                  boxShadow: "0 0 12px #00ff8888, 0 0 30px #00ff8833",
                  border: "3px solid var(--bg)",
                }}
              />
              <div
                className="glass"
                style={{
                  borderRadius: "16px",
                  padding: "24px 32px",
                  border: "1px solid rgba(0,255,136,0.15)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "12px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "#00ff88",
                        fontWeight: 600,
                        marginBottom: "4px",
                      }}
                    >
                      Education · Currently Enrolled
                    </div>
                    <h3
                      style={{
                        fontSize: "1.2rem",
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {education.institution}
                    </h3>
                    <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "2px" }}>
                      {education.degree}
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        padding: "4px 12px",
                        borderRadius: "6px",
                        background: "rgba(0,255,136,0.08)",
                        border: "1px solid rgba(0,255,136,0.2)",
                        color: "#00ff88",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      {education.period}
                    </div>
                    <div style={{ color: "var(--muted)", fontSize: "12px", marginTop: "4px" }}>
                      {education.location}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
