// app/page.js
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsTable from "@/components/ProjectsTable";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Aurora from "@/components/ui/Aurora";

export default function Home() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Aurora
          colorStops={["#5227FF", "#7cff67", "#5227FF"]}
          amplitude={1}
          blend={0.5}
          height={0.45}
          speed={1}
          glow={0.6}
          mouseInteraction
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