// App.jsx
import React, { useState, useEffect } from "react";
import LandingPage from "./landing/LandingPage";
import Navbar from "./navbar/Navbar";
import SectionsContainer from "./components/SectionsContainer";
import AboutUsSection from "./about/AboutUsSection";
import AppBackground from "./components/AppBackground";
import SkillsSection from "./skills/SkillsSection";
import ProjectsScroll from "./projects/ProjectsScroll";
import Lenis from "@studio-freight/lenis";
const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [darkMode]);
 useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      lerp: 0.08,
      direction: "vertical", // scroll طبيعي لأعلى/أسفل
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <AppBackground darkMode={darkMode} />
      <LandingPage id="home" />
      <SectionsContainer id="about" bgClass="" extraClass="text-white">
        <AboutUsSection />
      </SectionsContainer>
      <SectionsContainer id="skills" bgClass="" extraClass="text-white">
        <SkillsSection />
      </SectionsContainer>
      <SectionsContainer id="projects">
          <ProjectsScroll     />
      </SectionsContainer>
   
    </>
  );
};

export default App;
