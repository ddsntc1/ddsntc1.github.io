import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Landing from '../pages/Landing.jsx';
import About from '../pages/About.jsx';
import Projects from '../pages/Projects.jsx';
import Contact from '../pages/Contact.jsx';
import BullsOneShot from '../pages/project-details/BullsOneShot.jsx';
import NadoSajang from '../pages/project-details/NadoSajang.jsx';
import OnPremGPU from '../pages/project-details/OnPremGPU.jsx';
import LLMProjects from '../pages/project-details/LLMProjects.jsx';

function AppRouter() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects/bullsone" element={<BullsOneShot />} />
          <Route path="/projects/nadosajang" element={<NadoSajang />} />
          <Route path="/projects/gpu-server" element={<OnPremGPU />} />
          <Route path="/projects/llm" element={<LLMProjects />} />
        </Routes>
      </main>
    </>
  );
}

export default AppRouter;
