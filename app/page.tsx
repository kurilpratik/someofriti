import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import ProjectsAtAGlance from "@/components/ProjectsAtAGlance";
import { personJsonLd, websiteJsonLd } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <JsonLd data={[personJsonLd, websiteJsonLd]} />
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <ProjectsAtAGlance />
      </main>
      <Footer />
    </>
  );
}
