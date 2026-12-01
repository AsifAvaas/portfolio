import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import QuranLanding from "./pages/Quran/QuranLanding";
import {
  QuranPrivacyPage,
  QuranTermsPage,
} from "./pages/Quran/QuranLegalPage";

export function renderQuranRoute(url) {
  const helmetContext = {};
  const appHtml = renderToString(
    <StaticRouter location={url}>
      <HelmetProvider context={helmetContext}>
        <Routes>
          <Route path="/quran" element={<QuranLanding />} />
          <Route path="/quran/privacy" element={<QuranPrivacyPage />} />
          <Route path="/quran/toc" element={<QuranTermsPage />} />
          <Route path="/quran/terms" element={<QuranTermsPage />} />
          <Route path="/quran/*" element={<Navigate to="/quran" replace />} />
        </Routes>
      </HelmetProvider>
    </StaticRouter>
  );

  return {
    appHtml,
    helmet: helmetContext.helmet,
  };
}
