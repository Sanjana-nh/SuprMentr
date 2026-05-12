import React from 'react';
function Home() {
  return <h1>Home Page</h1>;
}
export default Home;
import React from 'react';
function About() {
  return <h1>About Us</h1>;
}
export default About;
import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
}
export default Navbar;
import React from 'react';
// Import all necessary React Router components
import { BrowserRouter, Routes, Route } from 'react-router-dom'; 
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import './App.css'; // Add basic styles here

function App() {
  return (
    // 1. BrowserRouter wraps the entire app
    <BrowserRouter>
      <div className="App">
        {/* The Navbar will be visible on every page */}
        <Navbar /> 

        {/* 2. Routes container defines all possible URL paths */}
        <Routes>
          {/* 3. Each Route maps a 'path' to an 'element' component */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;