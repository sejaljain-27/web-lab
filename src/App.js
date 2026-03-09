

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./compoents/Navbar";
import Cards from "./compoents/Cards";
import Footer from "./compoents/Footer";
import LikeButton from "./compoents/LikeButton";
import Courses from "./compoents/Courses";
import About from "./compoents/About";
import Contact from "./compoents/Contact";
import Login from "./compoents/login";

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <section className="hero">
                    <h1>Welcome!</h1>
                  </section>
                  <LikeButton />
                  <Cards />
                </>
              }
            />
            <Route path="/courses" element={<Courses />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

