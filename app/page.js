// app/page.js
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsTable from "@/components/ProjectsTable";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <Loader>
      <Header />
      <main>
        <Hero />
        <ProjectsTable />
      </main>
      <Footer />
    </Loader>
  );
}