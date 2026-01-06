import React from "react";
import { Routes, Route, Link} from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import NotFound from "./components/NotFound";
import Product from "./components/Product";
import Men from "./components/Men";
import Women from "./components/Women";
import Navbar from "./components/Navbar";
import CourseDetail from "./components/CourseDetail";
import Courses from "./components/Courses";
import Navbar2 from "./components/Navbar2";

const App = () => {
  return (
    <div className="bg-black h-screen overflow-auto text-white">
      <Navbar />
      <Navbar2 />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />}>
          <Route path="men" element={<Men />} />
          <Route path="women" element={<Women />} />
        </Route>
        <Route path="/courses" element={<Courses /> } />
        <Route path="/courses/:courseId" element={<CourseDetail />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
