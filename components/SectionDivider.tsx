"use client";

export default function SectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        padding: "0 1.5rem",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          height: "1px",
          background: flip
            ? "linear-gradient(90deg, transparent, var(--purple), transparent)"
            : "linear-gradient(90deg, transparent, var(--cyan), transparent)",
          opacity: 0.15,
        }}
      />
    </div>
  );
}
