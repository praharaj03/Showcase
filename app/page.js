// app/page.js
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsTable from "@/components/ProjectsTable";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ParticleRays from "@/components/ui/ParticleRays";

export default function Home() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <ParticleRays />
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
