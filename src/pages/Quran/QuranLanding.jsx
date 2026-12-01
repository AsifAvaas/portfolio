import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ZoomIn,
  Moon,
  Search,
  Languages,
  ShieldCheck,
  Download,
  ArrowRight,
  Lock,
} from "lucide-react";
import IconLight from "@/assets/images/Quran_App_Icon_Light.png";
import IconDark from "@/assets/images/Quran_App_Icon_Dark.png";
import { QuranLayout, useQuranTheme } from "./QuranLayout";

/* ──────────────────────────────────────────────────────────────────────────
 * SINGLE APP CONFIGURATION — Update store/APK links or version here
 * ────────────────────────────────────────────────────────────────────────── */
export const QURAN_APP_CONFIG = {
  appName: "Hafezi Al Quran",
  version: "1.0.0",
  platform: "Android",
  packageId: "com.hafezialquran.app",
  siteUrl: "https://www.asifakhuda.dev/quran",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.hafezialquran.app",
  showApkDownload: true, // Toggle to false if you want to hide the direct APK button
  apkDownloadUrl: "/quran/Hafezi-Al-Quran.apk",
};

const FEATURES = [
  {
    icon: BookOpen,
    title: "Authentic 15-Line Mushaf",
    description: (
      <>
        All 611 pages crisp and faithful to the printed Hafezi layout, with{" "}
        <code className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: "var(--q-badge)" }}>
          Surah
        </code>{" "}
        and{" "}
        <code className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: "var(--q-badge)" }}>
          Para • Page
        </code>{" "}
        orientation.
      </>
    ),
  },
  {
    icon: ZoomIn,
    title: "Smooth Multi-Page Zoom",
    description: (
      <>
        Pinch or double-tap up to{" "}
        <code className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: "var(--q-badge)" }}>
          3x
        </code>{" "}
        zoom while scrolling seamlessly across pages.
      </>
    ),
  },
  {
    icon: Moon,
    title: "Warm Night Reading Mode",
    description: (
      <>
        Custom dark mode with warm parchment calligraphy (
        <code className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: "var(--q-badge)" }}>
          #EDE6D6
        </code>
        ) on deep charcoal (
        <code className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: "var(--q-badge)" }}>
          #121614
        </code>
        ) plus Keep Screen Awake.
      </>
    ),
  },
  {
    icon: Search,
    title: "Instant Fuzzy Search",
    description: (
      <>
        Search any Surah, Para, or page number (
        <code className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: "var(--q-badge)" }}>
          2–612
        </code>
        ) with English, Bangla, and phonetic typo tolerance.
      </>
    ),
  },
  {
    icon: Languages,
    title: "Bilingual Interface",
    description: (
      <>
        Full <strong className="font-semibold" style={{ color: "var(--q-text)" }}>English</strong> and{" "}
        <strong className="font-semibold" style={{ color: "var(--q-text)" }}>বাংলা</strong> support,
        including Bangla numerals and named Bookmarks.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "100% Private & Offline",
    description: (
      <>
        Zero internet permission, zero analytics, zero ads, and all
        bookmarks/progress stay strictly on your device.
      </>
    ),
  },
];

function GooglePlayIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.006 1.006 0 0 1-.61-.92V2.734c0-.382.22-.73.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
    </svg>
  );
}

function LandingContent() {
  const { theme } = useQuranTheme();
  const isDark = theme === "dark";
  const heroIcon = isDark ? IconDark : IconLight;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
      {/* Hero Card */}
      <section
        aria-labelledby="quran-hero-heading"
        className="relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16 text-center shadow-sm transition-colors duration-200"
        style={{
          backgroundColor: "var(--q-hero-bg)",
          color: "var(--q-hero-text)",
          border: isDark
            ? "1px solid #2C3530"
            : "1px solid rgba(22, 93, 49, 0.18)",
        }}
      >
        {/* Subtle decorative geometric arch glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.35), transparent 65%)",
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          {/* Circular App Emblem (96px = 6rem, within 88px–104px) */}
          <div
            className="w-24 h-24 sm:w-[100px] sm:h-[100px] rounded-full p-1 mb-6 shadow-md"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              border: "1px solid rgba(255, 255, 255, 0.28)",
            }}
          >
            <img
              src={heroIcon}
              alt="Hafezi Al Quran App Icon"
              width={100}
              height={100}
              className="w-full h-full rounded-full object-cover block"
            />
          </div>

          {/* Version & Platform Badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              color: "var(--q-hero-text)",
              border: "1px solid rgba(255, 255, 255, 0.22)",
            }}
          >
            <span>
              Version {QURAN_APP_CONFIG.version} • {QURAN_APP_CONFIG.platform}
            </span>
          </div>

          {/* Exact App Title (no hyphen) */}
          <h1
            id="quran-hero-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "var(--q-hero-text)" }}
          >
            {QURAN_APP_CONFIG.appName}
          </h1>

          {/* Subtitle */}
          <p
            className="text-base sm:text-lg leading-relaxed max-w-xl mb-8"
            style={{
              color: isDark
                ? "rgba(242, 239, 233, 0.90)"
                : "rgba(255, 255, 255, 0.92)",
            }}
          >
            A distraction-free 15-line Hafezi Mushaf built for recitation and
            Hifz revision. 100% offline, zero ads, zero tracking.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <a
              href={QURAN_APP_CONFIG.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99]"
              style={{
                backgroundColor: isDark ? "#F2EFE9" : "#FFFFFF",
                color: "#165D31",
              }}
            >
              <GooglePlayIcon className="w-5 h-5 shrink-0" />
              <span>Get it on Google Play</span>
            </a>

            {QURAN_APP_CONFIG.showApkDownload && (
              <a
                href={QURAN_APP_CONFIG.apkDownloadUrl}
                download
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base transition-colors duration-150 hover:bg-white/20"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  color: "var(--q-hero-text)",
                  border: "1px solid rgba(255, 255, 255, 0.30)",
                }}
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Direct APK Download</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section aria-labelledby="quran-features-heading" className="mt-14 sm:mt-16">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2
            id="quran-features-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "var(--q-text)" }}
          >
            Designed for Focused Recitation &amp; Hifz
          </h2>
          <p
            className="mt-2 text-sm sm:text-base"
            style={{ color: "var(--q-text-muted)" }}
          >
            Every detail stays faithful to the classic printed 15-line Hafezi
            Mushaf—fast, calm, and completely offline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl p-6 transition-colors duration-200 flex flex-col"
                style={{
                  backgroundColor: "var(--q-card)",
                  border: "1px solid var(--q-border)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: "var(--q-badge)",
                    border: "1px solid var(--q-border)",
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "var(--q-accent)" }}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: "var(--q-text)" }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--q-text-muted)" }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Privacy & Trust Banner */}
      <section aria-labelledby="quran-trust-heading" className="mt-12 sm:mt-14">
        <div
          className="rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors duration-200"
          style={{
            backgroundColor: "var(--q-surface-alt)",
            border: "1px solid var(--q-border)",
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 mt-0.5"
              style={{
                backgroundColor: "var(--q-card)",
                border: "1px solid var(--q-border)",
              }}
            >
              <Lock
                className="w-5 h-5"
                style={{ color: "var(--q-accent)" }}
                aria-hidden="true"
              />
            </div>
            <div>
              <h2
                id="quran-trust-heading"
                className="text-lg sm:text-xl font-semibold"
                style={{ color: "var(--q-text)" }}
              >
                Built on Complete Privacy &amp; Trust
              </h2>
              <p
                className="mt-1.5 text-sm sm:text-base leading-relaxed max-w-2xl"
                style={{ color: "var(--q-text-muted)" }}
              >
                Hafezi Al Quran collects{" "}
                <strong style={{ color: "var(--q-text)" }}>
                  no personal data whatsoever
                </strong>
                . The app does not request internet access, embeds zero
                third-party analytics or ad SDKs, and keeps your bookmarks and
                reading progress strictly on your own device.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
            <Link
              to="/quran/privacy"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--q-btn-bg)",
                color: "var(--q-btn-text)",
                border: isDark ? "1px solid #2C3530" : "1px solid transparent",
              }}
            >
              <span>Privacy Policy</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/quran/toc"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              style={{
                backgroundColor: "var(--q-card)",
                color: "var(--q-accent)",
                border: "1px solid var(--q-border)",
              }}
            >
              <span>Terms of Use</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function QuranLanding() {
  const pageTitle = "Hafezi Al Quran — 15-Line Offline Mushaf for Android";
  const pageDescription =
    "Official page for Hafezi Al Quran — a distraction-free 15-line Hafezi Mushaf built for recitation and Hifz revision. 100% offline, zero ads, zero tracking.";

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={QURAN_APP_CONFIG.siteUrl} />
        <link rel="icon" type="image/png" href="/quran-icon.png" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={QURAN_APP_CONFIG.siteUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta
          property="og:image"
          content="https://www.asifakhuda.dev/quran-icon.png"
        />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:url" content={QURAN_APP_CONFIG.siteUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta
          name="twitter:image"
          content="https://www.asifakhuda.dev/quran-icon.png"
        />
      </Helmet>

      <QuranLayout variant="landing">
        <LandingContent />
      </QuranLayout>
    </>
  );
}
