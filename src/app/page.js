import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <Projects />
      <div className="separator" />
      <Skills />
      <div className="separator" />
      <Education />
      <Footer />
      <ScrollToTop />
    </>
  );
}
