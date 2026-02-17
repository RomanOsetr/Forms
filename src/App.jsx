import './App.css'
import "./styles.css";
import { Routes, Route } from "react-router-dom";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";

import Home from "./Components/Pages/Home";
import About from "./Components/Pages/About";
import Courses from "./Components/Pages/Courses";

export default function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>

      <Footer />
    </div>
  );
}