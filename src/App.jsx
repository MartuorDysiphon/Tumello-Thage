import useReveal from "./hooks/useReveal.js";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress.jsx";
import Header from "./components/Header/Header.jsx";
import SocialRail from "./components/SocialRail/SocialRail.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Ticker from "./components/Ticker/Ticker.jsx";
import Profile from "./components/Profile/Profile.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Experience from "./components/Experience/Experience.jsx";
import Education from "./components/Education/Education.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";

export default function App() {
  useReveal();

  return (
    <>
      <ScrollProgress />
      <Header />
      <SocialRail />
      <main id="top">
        <Hero />
        <Ticker />
        <Profile />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}