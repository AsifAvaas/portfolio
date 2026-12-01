import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { Calendar, List, ShieldCheck, FileText } from "lucide-react";
import privacyRaw from "../../../legal/PRIVACY_POLICY.md?raw";
import termsRaw from "../../../legal/TERMS_OF_USE.md?raw";
import { QuranLayout, CONTACT_EMAIL } from "./QuranLayout";

function slugifyHeading(heading) {
  return heading
    .replace(/^\d+\.\s*/, "") // strip leading numbering like "1. " for clean anchors
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeLegalText(raw) {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/Hafezi Al-Quran/g, "Hafezi Al Quran")
    .replace(/\[your contact email here\]/gi, CONTACT_EMAIL);
}

function parseLegalMarkdown(rawMarkdown) {
  const cleaned = normalizeLegalText(rawMarkdown);
  const lines = cleaned.split("\n");

  let title = "";
  let lastUpdated = "";
  const introParagraphs = [];
  const sections = [];
  let currentSection = null;
  let currentList = null;

  const flushList = () => {
    if (currentList && currentList.length > 0 && currentSection) {
      currentSection.blocks.push({ type: "ul", items: currentList });
      currentList = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }

    if (line.startsWith("# ")) {
      title = line.slice(2).trim();
      continue;
    }

    const updatedMatch = line.match(
      /^\*\*Last updated:\*\*\s*(.+)$/i
    );
    if (updatedMatch) {
      lastUpdated = updatedMatch[1].trim();
      continue;
    }

    if (line.startsWith("## ")) {
      flushList();
      const heading = line.slice(3).trim();
      currentSection = {
        id: slugifyHeading(heading),
        heading,
        blocks: [],
      };
      sections.push(currentSection);
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      const itemText = line.slice(2).trim();
      if (!currentList) currentList = [];
      currentList.push(itemText);
      continue;
    }

    flushList();
    if (currentSection) {
      currentSection.blocks.push({ type: "p", text: line });
    } else {
      introParagraphs.push(line);
    }
  }

  flushList();

  return {
    title,
    lastUpdated,
    introParagraphs,
    sections,
  };
}

function renderInlineContent(text) {
  // Tokenize bold (**...**), markdown links ([label](url)), and bare email addresses
  const tokenRegex =
    /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**")) {
      const inner = part.slice(2, -2);
      // Check if bolded text itself is an email address
      if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(inner)) {
        return (
          <a
            key={idx}
            href={`mailto:${inner}`}
            className="font-semibold underline underline-offset-4"
            style={{ color: "var(--q-accent)" }}
          >
            {inner}
          </a>
        );
      }
      return (
        <strong
          key={idx}
          className="font-semibold"
          style={{ color: "var(--q-text)" }}
        >
          {inner}
        </strong>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      return (
        <a
          key={idx}
          href={href}
          className="font-medium underline underline-offset-4"
          style={{ color: "var(--q-accent)" }}
        >
          {label}
        </a>
      );
    }

    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="font-medium underline underline-offset-4"
          style={{ color: "var(--q-accent)" }}
        >
          {part}
        </a>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const PARSED_DOCS = {
  privacy: {
    ...parseLegalMarkdown(privacyRaw),
    metaTitle: "Privacy Policy — Hafezi Al Quran",
    metaDescription:
      "Official Privacy Policy for Hafezi Al Quran. 100% offline Quran Mushaf app with zero personal data collection, zero tracking, and zero runtime permissions.",
    canonicalUrl: "https://www.asifakhuda.dev/quran/privacy",
    badgeLabel: "Google Play Store Privacy Policy",
    icon: ShieldCheck,
  },
  terms: {
    ...parseLegalMarkdown(termsRaw),
    metaTitle: "Terms of Use — Hafezi Al Quran",
    metaDescription:
      "Official Terms of Use and Terms & Conditions for Hafezi Al Quran, a free, offline 15-line Quran reading application for Android.",
    canonicalUrl: "https://www.asifakhuda.dev/quran/toc",
    badgeLabel: "Terms & Conditions",
    icon: FileText,
  },
};

function LegalDocument({ docType }) {
  const { hash, pathname } = useLocation();
  const doc = PARSED_DOCS[docType];
  const HeaderIcon = doc.icon;

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [hash, pathname]);

  const handleTocClick = (e, sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      e.preventDefault();
      window.history.replaceState(null, "", `#${sectionId}`);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Helmet>
        <title>{doc.metaTitle}</title>
        <meta name="title" content={doc.metaTitle} />
        <meta name="description" content={doc.metaDescription} />
        <link rel="canonical" href={doc.canonicalUrl} />
        <link rel="icon" type="image/png" href="/quran-icon.png" />

        <meta property="og:type" content="article" />
        <meta property="og:url" content={doc.canonicalUrl} />
        <meta property="og:title" content={doc.metaTitle} />
        <meta property="og:description" content={doc.metaDescription} />
        <meta
          property="og:image"
          content="https://www.asifakhuda.dev/quran-icon.png"
        />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:url" content={doc.canonicalUrl} />
        <meta name="twitter:title" content={doc.metaTitle} />
        <meta name="twitter:description" content={doc.metaDescription} />
        <meta
          name="twitter:image"
          content="https://www.asifakhuda.dev/quran-icon.png"
        />
      </Helmet>

      <QuranLayout variant="legal">
        <div className="mx-auto w-full max-w-[720px] px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
          <article aria-labelledby="legal-doc-title">
            {/* Document Header */}
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: "var(--q-badge)",
                    color: "var(--q-accent)",
                    border: "1px solid var(--q-border)",
                  }}
                >
                  <HeaderIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{doc.badgeLabel}</span>
                </span>

                {doc.lastUpdated && (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: "var(--q-card)",
                      color: "var(--q-text-muted)",
                      border: "1px solid var(--q-border)",
                    }}
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Last updated: {doc.lastUpdated}</span>
                  </span>
                )}
              </div>

              <h1
                id="legal-doc-title"
                className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight"
                style={{ color: "var(--q-text)" }}
              >
                {doc.title}
              </h1>

              {doc.introParagraphs.length > 0 && (
                <div className="mt-5 space-y-4">
                  {doc.introParagraphs.map((para, i) => (
                    <p
                      key={i}
                      className="text-base sm:text-[17px] leading-[1.8]"
                      style={{ color: "var(--q-text-muted)" }}
                    >
                      {renderInlineContent(para)}
                    </p>
                  ))}
                </div>
              )}
            </header>

            {/* Clickable Table of Contents Box */}
            {doc.sections.length > 0 && (
              <nav
                aria-label="Table of Contents"
                className="rounded-2xl p-5 sm:p-6 mb-10 transition-colors duration-200"
                style={{
                  backgroundColor: "var(--q-surface-alt)",
                  border: "1px solid var(--q-border)",
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <List
                    className="w-4 h-4"
                    style={{ color: "var(--q-accent)" }}
                    aria-hidden="true"
                  />
                  <h2
                    className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                    style={{ color: "var(--q-text)" }}
                  >
                    Table of Contents
                  </h2>
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {doc.sections.map((sec, idx) => (
                    <li key={sec.id} className="min-w-0">
                      <a
                        href={`#${sec.id}`}
                        onClick={(e) => handleTocClick(e, sec.id)}
                        className="inline-flex items-baseline gap-2 py-0.5 font-medium hover:underline underline-offset-4 transition-colors"
                        style={{ color: "var(--q-accent)" }}
                      >
                        <span
                          className="text-xs font-mono shrink-0"
                          style={{ color: "var(--q-text-muted)" }}
                        >
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span>{sec.heading.replace(/^\d+\.\s*/, "")}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Document Body Card */}
            <div
              className="rounded-2xl p-6 sm:p-9 space-y-9 transition-colors duration-200"
              style={{
                backgroundColor: "var(--q-card)",
                border: "1px solid var(--q-border)",
              }}
            >
              {doc.sections.map((section, sIdx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24"
                  style={
                    sIdx > 0
                      ? {
                          paddingTop: "2rem",
                          borderTop: "1px solid var(--q-border)",
                        }
                      : undefined
                  }
                >
                  <h2
                    className="text-xl sm:text-2xl font-semibold tracking-tight mb-3.5"
                    style={{ color: "var(--q-text)" }}
                  >
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => handleTocClick(e, section.id)}
                      className="hover:underline underline-offset-4"
                    >
                      {section.heading}
                    </a>
                  </h2>

                  <div className="space-y-4">
                    {section.blocks.map((block, bIdx) => {
                      if (block.type === "ul") {
                        return (
                          <ul
                            key={bIdx}
                            className="space-y-2.5 pl-5 list-disc marker:text-[var(--q-accent)]"
                          >
                            {block.items.map((item, iIdx) => (
                              <li
                                key={iIdx}
                                className="text-base leading-[1.8] pl-1"
                                style={{ color: "var(--q-text-muted)" }}
                              >
                                {renderInlineContent(item)}
                              </li>
                            ))}
                          </ul>
                        );
                      }

                      return (
                        <p
                          key={bIdx}
                          className="text-base leading-[1.8]"
                          style={{ color: "var(--q-text-muted)" }}
                        >
                          {renderInlineContent(block.text)}
                        </p>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </QuranLayout>
    </>
  );
}

export function QuranPrivacyPage() {
  return <LegalDocument docType="privacy" />;
}

export function QuranTermsPage() {
  return <LegalDocument docType="terms" />;
}
