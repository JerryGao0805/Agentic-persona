import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider flip />
      <Journey />
      <SectionDivider />
      <Skills />
      <SectionDivider flip />
      <Portfolio />
      <SectionDivider />
      <Contact />
    </main>
  );
}
