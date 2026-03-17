import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yang Gao — Software Engineer",
  description:
    "Software Engineer specializing in cloud-native backend systems, distributed architectures, and GenAI. Experienced in Spring Boot, GCP/Kubernetes, Kafka, and GitOps.",
  keywords: ["Yang Gao", "Software Engineer", "Cloud", "GCP", "Kubernetes", "Kafka", "Spring Boot", "GenAI"],
  authors: [{ name: "Yang Gao" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
