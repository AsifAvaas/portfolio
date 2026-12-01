import React, { createContext, useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, ArrowLeft, Mail } from "lucide-react";
import IconLight from "@/assets/images/Quran_App_Icon_Light.png";
import IconDark from "@/assets/images/Quran_App_Icon_Dark.png";

const STORAGE_KEY = "hafezi_quran_theme";
export const CONTACT_EMAIL = "asif13.aak@gmail.com";

const QuranThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

export const useQuranTheme = () => useContext(QuranThemeContext);

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }
  } catch {
    // Ignore storage access errors in restricted webviews
  }
  return "light";
}

export function QuranLayout({ children, variant = "landing" }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const isDark = theme === "dark";
  const appLogo = isDark ? IconDark : IconLight;

  return (
    <QuranThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        data-quran-theme={theme}
        className="quran-shell min-h-screen flex flex-col antialiased selection:bg-[#165D31]/20"
        style={{
          "--q-bg": isDark ? "#121614" : "#FAF8F5",
          "--q-surface-alt": isDark ? "#1B211E" : "#EBE4D8",
          "--q-card": isDark ? "#1B211E" : "#FFFFFF",
          "--q-badge": isDark ? "#262E2A" : "#EBE4D8",
          "--q-border": isDark ? "#2C3530" : "#E5D9C8",
          "--q-accent": isDark ? "#4CAF73" : "#165D31",
          "--q-hero-bg": isDark ? "#184A2C" : "#165D31",
          "--q-hero-text": isDark ? "#F2EFE9" : "#FFFFFF",
          "--q-btn-bg": isDark ? "#184A2C" : "#165D31",
          "--q-btn-text": isDark ? "#F2EFE9" : "#FFFFFF",
          "--q-text": isDark ? "#F2EFE9" : "#1F1F1F",
          "--q-text-muted": isDark ? "rgba(255, 255, 255, 0.70)" : "#5C5C5C",
          backgroundColor: "var(--q-bg)",
          color: "var(--q-text)",
          fontFamily:
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans Bengali', sans-serif",
          transition: "background-color 0.2s ease, color 0.2s ease",
        }}
      >
        {/* Top Navigation Bar */}
        <header
          style={{
            backgroundColor: isDark
              ? "rgba(27, 33, 30, 0.92)"
              : "rgba(250, 248, 245, 0.92)",
            borderBottom: "1px solid var(--q-border)",
          }}
          className="sticky top-0 z-40 backdrop-blur-md transition-colors duration-200"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            {variant === "legal" ? (
              <div className="flex items-center gap-3 min-w-0">
                <Link
                  to="/quran"
                  className="inline-flex items-center gap-2 text-sm font-medium rounded-full px-3 py-1.5 transition-colors"
                  style={{
                    color: "var(--q-accent)",
                    backgroundColor: "var(--q-badge)",
                    border: "1px solid var(--q-border)",
                  }}
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">Back to Hafezi Al Quran</span>
                </Link>
                <Link
                  to="/quran"
                  aria-label="Hafezi Al Quran Home"
                  className="hidden sm:inline-flex items-center gap-2.5 shrink-0"
                >
                  <img
                    src={appLogo}
                    alt="Hafezi Al Quran Logo"
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover shrink-0"
                    style={{ border: "1px solid var(--q-border)" }}
                  />
                </Link>
              </div>
            ) : (
              <Link
                to="/quran"
                className="inline-flex items-center gap-3 group focus:outline-none"
              >
                <img
                  src={appLogo}
                  alt="Hafezi Al Quran Logo"
                  width={38}
                  height={38}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover shrink-0 transition-transform duration-200 group-hover:scale-105"
                  style={{ border: "1px solid var(--q-border)" }}
                />
                <span
                  className="text-base sm:text-lg font-semibold tracking-tight"
                  style={{ color: "var(--q-text)" }}
                >
                  Hafezi Al Quran
                </span>
              </Link>
            )}

            {/* Right Controls: circular logo on mobile legal + Theme Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              {variant === "legal" && (
                <Link
                  to="/quran"
                  aria-label="Hafezi Al Quran Home"
                  className="sm:hidden inline-flex items-center"
                >
                  <img
                    src={appLogo}
                    alt="Hafezi Al Quran Logo"
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover"
                    style={{ border: "1px solid var(--q-border)" }}
                  />
                </Link>
              )}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  isDark ? "Switch to Light Mode" : "Switch to Dark Mode"
                }
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  backgroundColor: "var(--q-card)",
                  color: "var(--q-text)",
                  border: "1px solid var(--q-border)",
                }}
              >
                {isDark ? (
                  <>
                    <Sun
                      className="w-4 h-4"
                      style={{ color: "var(--q-accent)" }}
                      aria-hidden="true"
                    />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon
                      className="w-4 h-4"
                      style={{ color: "var(--q-accent)" }}
                      aria-hidden="true"
                    />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Main Page Content */}
        <main className="flex-1">{children}</main>

        {/* Shared Footer */}
        <footer
          style={{
            backgroundColor: "var(--q-surface-alt)",
            borderTop: "1px solid var(--q-border)",
          }}
          className="mt-16 transition-colors duration-200"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <img
                  src={appLogo}
                  alt="Hafezi Al Quran"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover"
                  style={{ border: "1px solid var(--q-border)" }}
                />
                <div className="text-sm">
                  <span
                    className="font-semibold"
                    style={{ color: "var(--q-text)" }}
                  >
                    Hafezi Al Quran
                  </span>
                  <span
                    className="mx-2"
                    style={{ color: "var(--q-text-muted)" }}
                  >
                    •
                  </span>
                  <span style={{ color: "var(--q-text-muted)" }}>
                    15-Line Offline Mushaf
                  </span>
                </div>
              </div>

              <nav
                aria-label="Hafezi Al Quran Footer Navigation"
                className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm font-medium"
              >
                <Link
                  to="/quran"
                  className="hover:underline underline-offset-4 px-1.5"
                  style={{ color: "var(--q-accent)" }}
                >
                  App Overview
                </Link>
                <span aria-hidden="true" style={{ color: "var(--q-text-muted)" }}>
                  •
                </span>
                <Link
                  to="/quran/privacy"
                  className="hover:underline underline-offset-4 px-1.5"
                  style={{ color: "var(--q-accent)" }}
                >
                  Privacy Policy
                </Link>
                <span aria-hidden="true" style={{ color: "var(--q-text-muted)" }}>
                  •
                </span>
                <Link
                  to="/quran/toc"
                  className="hover:underline underline-offset-4 px-1.5"
                  style={{ color: "var(--q-accent)" }}
                >
                  Terms of Use
                </Link>
                <span aria-hidden="true" style={{ color: "var(--q-text-muted)" }}>
                  •
                </span>
                <a
                  href="/"
                  className="hover:underline underline-offset-4 px-1.5"
                  style={{ color: "var(--q-accent)" }}
                >
                  Developer Portfolio
                </a>
              </nav>
            </div>

            <div
              className="mt-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm"
              style={{
                borderTop: "1px solid var(--q-border)",
                color: "var(--q-text-muted)",
              }}
            >
              <p>© {new Date().getFullYear()} Hafezi Al Quran. Built by Asif A Khuda.</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 font-medium hover:underline underline-offset-4"
                style={{ color: "var(--q-accent)" }}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </QuranThemeContext.Provider>
  );
}
