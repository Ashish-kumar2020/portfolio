import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ChatWidget from "./components/layout/ChatWidget";
import Hero from "./sections/Hero";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience/Experience";
import Projects from "./sections/Projects/Project";
import Contact from "./sections/Contact/Contact";


function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Skills/>
        <Experience/>
        <Projects/>
        <Contact/>
      </main>

      <Footer />

      <ChatWidget />
    </>
  );
}

export default App;