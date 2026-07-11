import Navbar from "../Componets/Navbar";
import Hero from "../Componets/Hero";
import About from "./About";
import Skills from "./Skills";
import Services from "./Services";
import Projects from "./Projects";
import Contact from "./Contect";
import Footer from "../Componets/Footer";
const Home = () => {
  return (
    <>
    <Navbar/>
      <Hero />
      <About />
      <Skills/>
      <Services/>
      <Projects/>
      <Contact/>
      <Footer/>
    </>
  );
};

export default Home;