import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './assets/Home/Home.jsx';
import About from './assets/About/About.jsx';
import Contact from './assets/Contact/Contact.jsx';
import Project from './assets/Project/Project.jsx';
import Navbar from './assets/Navbar/Navbar.jsx';
const App = () => {
  
  return (
    <BrowserRouter>
      {/* Umumiy konteyner */}
      <div className= ' w-full   mx-auto px-4 sm:px-6 lg:px-8  bg-gradient-to-tl from-blue-800 to-purple-800 relative overflow-hidden'>

      
      <Navbar/>
        {/* CONTROLLER: sahifa kontenti vaqti */}
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
