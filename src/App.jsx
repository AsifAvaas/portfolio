import React, { useState, Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./assets/css/index.css";

// Eagerly load above-the-fold content
import Header from "./pages/Header/Header";
import Hero from "./pages/Hero/Hero";

// Lazy load everything below the fold and heavy components
const Skills = lazy(() => import("./pages/Skills/Skills"));
const Education = lazy(() => import("./pages/Education/Education"));
const Experience = lazy(() => import("./pages/Experience/Experience"));
const Projects = lazy(() => import("./pages/Projects/Projects"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const ChatBot = lazy(() => import("./components/chatbot"));

export default function App() {
  const [isOnePage, setIsOnePage] = useState(true);

  return (
    <HelmetProvider>
      <Header />
      <Suspense
        fallback={<div className="loading-spinner">Loading sections...</div>}
      >
        {isOnePage ? (
          <>
            <div id="home">
              <Hero />
            </div>
            <div id="Skills">
              <Skills />
            </div>
            <div id="Education">
              <Education />
            </div>
            <div id="Experience">
              <Experience />
            </div>
            <div id="Projects">
              <Projects />
            </div>
            <div id="Contact">
              <Contact />
            </div>
          </>
        ) : (
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        )}

        {/* Chatbots are notorious performance killers. Lazy loading this alone might bump your score 10-20 points. */}
        <ChatBot />
      </Suspense>
    </HelmetProvider>
  );
}
