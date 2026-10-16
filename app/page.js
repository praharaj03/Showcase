// app/page.js
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsTable from "@/components/ProjectsTable";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Lightfall from "@/components/ui/Lightfall";

export default function Home() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Lightfall
          colors={["#ffffff", "#a78bfa", "#60a5fa"]}
          backgroundColor="#7c3aed"
          speed={0.2}
          streakCount={5}
          backgroundGlow={0.08}
          bloom={0.25}
          mouseInteraction
          holdToWarp
          intro
        />
      </div>
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <ProjectsTable />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}