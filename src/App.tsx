
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import useReveal from "./hooks/useReveal";
import BackToTop from "./components/BackToTop";
import ProjectDetail from "./pages/ProjectsDetail";
import NotFound from "./pages/NotFound";
import Preloader from "./components/Preloader";
import StarBackground from "./components/StarBackground";
import SectionDivider from "./components/SectionDivider";

function HomePage() {
  useReveal();

  return (
    <>
      <Navbar />
      <BackToTop />

      <main>
        <Hero />

          <SectionDivider title="ABOUT" />
          <About />

          <SectionDivider title="SKILLS" />
          <Skills />

          <SectionDivider title="PROJECTS" />
          <Projects />

          <SectionDivider title="EXPERIENCE" />
          <Experience />

          <SectionDivider title="CONTACT" />
          <Contact />
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <StarBackground />

      <div className="site-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
