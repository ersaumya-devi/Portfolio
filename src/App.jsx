import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contect";
import Projects from "./Pages/Projects";
import Services from "./Pages/Services";
import Skills from "./Pages/Skills";

function App() {
  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contect" element={<Contact />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="Services" element={<Services />} />
        <Route path="Skills" element={<Skills />} />
      </Routes>

      
    </>
  );
}

export default App;
