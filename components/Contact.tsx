"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: "120px 1.5rem 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gradient orb */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(123,47,255,0.1) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "700px", margin: "0 auto", position: "relative", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label" style={{ marginBottom: "1rem" }}>
            // Get in Touch
          </p>
          <h2
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              marginBottom: "1.5rem",
            }}
          >
            Let&apos;s Build
            <br />
            <span className="text-gradient">Something Great</span>
          </h2>
          <p
            style={{
              color: "rgba(226,232,240,0.6)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              marginBottom: "3rem",
              maxWidth: "500px",
              margin: "0 auto 3rem",
            }}
          >
            I&apos;m actively looking for Backend, Platform, and AI Engineering roles.
            If you&apos;re building something ambitious — let&apos;s talk.
          </p>

          {/* Email CTA */}
          <motion.a
            href="mailto:yanggao0805@gmail.com"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: "18px 40px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(123,47,255,0.15))",
              border: "1px solid rgba(0,212,255,0.3)",
              color: "var(--text)",
              textDecoration: "none",
              fontSize: "1.1rem",
              fontWeight: 700,
              letterSpacing: "-0.01em",
              boxShadow: "0 4px 30px rgba(0,212,255,0.1)",
              transition: "all 0.2s",
              marginBottom: "3rem",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--cyan)",
                boxShadow: "0 0 10px var(--cyan)",
                flexShrink: 0,
              }}
            />
            yanggao0805@gmail.com
          </motion.a>

          {/* Links row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            {[
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/yanggao-04a1bb38a",
                icon: "in",
              },
              { label: "GitHub", href: "#portfolio", icon: "gh" },
              { label: "Email", href: "mailto:yanggao0805@gmail.com", icon: "@" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "var(--muted)",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                }}
              >
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "6px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "monospace",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--cyan)",
                  }}
                >
                  {link.icon}
                </span>
                {link.label}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
        style={{
          textAlign: "center",
          marginTop: "80px",
          paddingTop: "40px",
          borderTop: "1px solid var(--border)",
          color: "var(--muted)",
          fontSize: "13px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span>
            <span className="text-gradient" style={{ fontWeight: 700 }}>
              Yang Gao
            </span>{" "}
            · Software Engineer
          </span>
          <span>Jersey City, NJ · {new Date().getFullYear()}</span>
          <span style={{ fontFamily: "monospace", fontSize: "11px", opacity: 0.5 }}>
            Built with Next.js + Framer Motion
          </span>
        </div>
      </motion.footer>
    </section>
  );
}
