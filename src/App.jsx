import { Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Quiz from "./components/Quiz";
import Home from "./components/Home";
import Contact from "./components/Contact";
import About from "./components/About";
function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
      </>
  );
}
export default App;