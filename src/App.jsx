import React, { useState, Suspense, lazy } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./assets/css/index.css";

// Eagerly load standalone Hafezi Al Quran micro-site routes (zero loader / crawler-ready)
import QuranLanding from "./pages/Quran/QuranLanding";
import {
  QuranPrivacyPage,
  QuranTermsPage,
} from "./pages/Quran/QuranLegalPage";

// Eagerly load above-the-fold portfolio content
import Header from "./pages/Header/Header";
import Hero from "./pages/Hero/Hero";
import GlobalLoader from "./components/ui/GlobalLoader";

// Lazy load everything below the fold and heavy components for main portfolio
const Skills = lazy(() => import("./pages/Skills/Skills"));
const Education = lazy(() => import("./pages/Education/Education"));
const Experience = lazy(() => import("./pages/Experience/Experience"));
const Projects = lazy(() => import("./pages/Projects/Projects"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const ChatBot = lazy(() => import("./components/chatbot"));

export default function App({ helmetContext }) {
  const [isOnePage] = useState(true);
  const { pathname } = useLocation();
  const isQuranMicrosite =
    pathname === "/quran" || pathname.startsWith("/quran/");

  if (isQuranMicrosite) {
    return (
      <HelmetProvider context={helmetContext}>
        <Routes>
          <Route path="/quran" element={<QuranLanding />} />
          <Route path="/quran/privacy" element={<QuranPrivacyPage />} />
          <Route path="/quran/toc" element={<QuranTermsPage />} />
          <Route path="/quran/terms" element={<QuranTermsPage />} />
          <Route path="/quran/*" element={<Navigate to="/quran" replace />} />
        </Routes>
      </HelmetProvider>
    );
  }

  return (
    <HelmetProvider context={helmetContext}>
      <Header />
      <Suspense fallback={<GlobalLoader />}>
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
