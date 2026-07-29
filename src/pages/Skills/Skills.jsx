import React, { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Code2, Database, Cloud, Cpu } from "lucide-react";
import IconCloudDemo from "@/components/globe";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaLinux,
  FaAws,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiWebpack,
  SiRedux,
  SiFirebase,
  SiVercel,
  SiVite,
  SiJavascript,
  SiMysql,
  SiExpress,
  SiFlutter,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { BsFileEarmarkCode, BsGrid1X2 } from "react-icons/bs";
import { FcWorkflow } from "react-icons/fc";

/* ─── Tilt + glow-follow card ─────────────────────────────── */
const MagneticCard = ({ children, accentRgb }) => {
  const ref = useRef(null);
  const glowRef = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -6;
    const rotY = ((x - cx) / cx) * 6;
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(260px circle at ${x}px ${y}px, rgba(${accentRgb},0.13), transparent 70%)`;
    }
  };

  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    if (glowRef.current) glowRef.current.style.background = "transparent";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transition: "transform 0.15s ease, box-shadow 0.3s ease",
        willChange: "transform",
      }}
    >
      <div
        ref={glowRef}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          borderRadius: "inherit",
        }}
      />
      {children}
    </div>
  );
};

/* ─── Skill Card ───────────────────────────────────────────── */
const SkillCard = ({ icon: Icon, title, skills, theme, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <MagneticCard accentRgb={theme.accentRgb}>
      <div
        className="skill-card"
        style={{
          height: "100%",
          position: "relative",
          borderRadius: "20px",
          padding: "1px",
          background: hovered
            ? `linear-gradient(135deg, rgba(${theme.accentRgb},0.5) 0%, rgba(${theme.accentRgb},0.08) 50%, transparent 100%)`
            : "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
          transition: "background 0.4s ease",
          animationDelay: `${index * 0.1}s`,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          style={{
            background: "linear-gradient(145deg, #0c1228 0%, #070d1f 100%)",
            borderRadius: "19px",
            padding: "28px",
            position: "relative",
            overflow: "hidden",
            height: "100%",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span
            style={{
              position: "absolute",
              right: "-8px",
              top: "-18px",
              fontSize: "120px",
              fontFamily: "'Space Mono', monospace",
              fontWeight: 700,
              color: `rgba(${theme.accentRgb},0.04)`,
              lineHeight: 1,
              userSelect: "none",
              pointerEvents: "none",
              transition: "color 0.4s",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: "20%",
              right: "20%",
              height: "2px",
              background: `linear-gradient(90deg, transparent, rgba(${theme.accentRgb},0.8), transparent)`,
              opacity: hovered ? 1 : 0.3,
              transition: "opacity 0.4s, left 0.4s, right 0.4s",
              ...(hovered ? { left: "5%", right: "5%" } : {}),
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: "80px",
              height: "80px",
              background: `radial-gradient(circle at bottom right, rgba(${theme.accentRgb},0.12), transparent 70%)`,
              borderRadius: "0 0 19px 0",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "22px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `rgba(${theme.accentRgb},0.1)`,
                border: `1px solid rgba(${theme.accentRgb},0.2)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                boxShadow: hovered
                  ? `0 0 18px rgba(${theme.accentRgb},0.25)`
                  : "none",
                transform: hovered ? "scale(1.1)" : "scale(1)",
              }}
            >
              {/* Header Icon Fix */}
              <Icon
                style={{
                  width: 22,
                  height: 22,
                  color: `rgb(${theme.accentRgb})`,
                }}
                aria-hidden="true"
                role="presentation"
              />
            </div>

            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: `rgba(${theme.accentRgb},0.7)`,
                  marginBottom: "2px",
                }}
              >
                {theme.label}
              </p>
              <h3
                style={{
                  fontSize: "20px",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  color: "#f0f4ff",
                  lineHeight: 1.1,
                }}
              >
                {title}
              </h3>
            </div>
          </div>

          <div
            style={{
              height: "1px",
              background: `linear-gradient(90deg, rgba(${theme.accentRgb},0.3), rgba(255,255,255,0.04) 60%, transparent)`,
              marginBottom: "20px",
            }}
          />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "auto",
            }}
          >
            {skills.map((skill, i) => (
              <div
                key={i}
                className="skill-badge"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  background: `rgba(${theme.accentRgb},0.05)`,
                  border: `1px solid rgba(${theme.accentRgb},0.12)`,
                  fontSize: "12px",
                  fontFamily: "'Space Mono', monospace",
                  color: "#b0bcd4",
                  cursor: "default",
                  transition: "all 0.22s ease",
                  animationDelay: `${index * 0.1 + i * 0.04}s`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `rgba(${theme.accentRgb},0.14)`;
                  e.currentTarget.style.borderColor = `rgba(${theme.accentRgb},0.35)`;
                  e.currentTarget.style.color = "#e8eeff";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `rgba(${theme.accentRgb},0.05)`;
                  e.currentTarget.style.borderColor = `rgba(${theme.accentRgb},0.12)`;
                  e.currentTarget.style.color = "#b0bcd4";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "15px",
                  }}
                >
                  {skill.icon}
                </span>
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </MagneticCard>
  );
};

/* ─── Main Section ─────────────────────────────────────────── */
const SkillsSection = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Frontend",
      theme: {
        accentRgb: "99,210,255",
        label: "Interface",
      },
      skills: [
        {
          name: "React",
          icon: (
            <FaReact
              style={{ color: "#61DAFB" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Next.js",
          icon: (
            <SiNextdotjs
              style={{ color: "#fff" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "JavaScript",
          icon: (
            <SiJavascript
              style={{ color: "#f0db4e" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Tailwind",
          icon: (
            <SiTailwindcss
              style={{ color: "#38B2AC" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Flutter",
          icon: (
            <SiFlutter
              style={{ color: "#54C5F8" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "HTML5/CSS3",
          icon: (
            <BsFileEarmarkCode
              style={{ color: "#E34F26" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
      ],
    },
    {
      icon: Database,
      title: "Backend",
      theme: {
        accentRgb: "52,211,153",
        label: "Server-side",
      },
      skills: [
        {
          name: "Node.js",
          icon: (
            <FaNodeJs
              style={{ color: "#339933" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Python",
          icon: (
            <FaPython
              style={{ color: "#3776AB" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "MongoDB",
          icon: (
            <SiMongodb
              style={{ color: "#47A248" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "MySQL",
          icon: (
            <SiMysql
              style={{ color: "#00758F" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Express",
          icon: (
            <SiExpress
              style={{ color: "#ccc" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "REST APIs",
          icon: (
            <BsGrid1X2
              style={{ color: "#FF6C37" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
      ],
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      theme: {
        accentRgb: "251,146,60",
        label: "Infrastructure",
      },
      skills: [
        {
          name: "AWS",
          icon: (
            <FaAws
              style={{ color: "#FF9900" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Docker",
          icon: (
            <FaDocker
              style={{ color: "#2496ED" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Kubernetes",
          icon: (
            <BsGrid1X2
              style={{ color: "#326CE5" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "CI/CD",
          icon: <FcWorkflow aria-hidden="true" role="presentation" />,
        },
        {
          name: "Git",
          icon: (
            <FaGitAlt
              style={{ color: "#F05032" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Linux",
          icon: (
            <FaLinux
              style={{ color: "#FCC624" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
      ],
    },
    {
      icon: Cpu,
      title: "Tools & Tech",
      theme: {
        accentRgb: "232,121,249",
        label: "Ecosystem",
      },
      skills: [
        {
          name: "VS Code",
          icon: (
            <TbBrandVscode
              style={{ color: "#007ACC" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Webpack",
          icon: (
            <SiWebpack
              style={{ color: "#8DD6F9" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Redux",
          icon: (
            <SiRedux
              style={{ color: "#764ABC" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Firebase",
          icon: (
            <SiFirebase
              style={{ color: "#FFCA28" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Vercel",
          icon: (
            <SiVercel
              style={{ color: "#fff" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
        {
          name: "Vite",
          icon: (
            <SiVite
              style={{ color: "#646CFF" }}
              aria-hidden="true"
              role="presentation"
            />
          ),
        },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Tech Stack & Skills | Asif A Khuda</title>
        <meta
          name="description"
          content="Explore the technical arsenal of Asif A Khuda. Proficient in Frontend (React, Next.js), Backend (Node.js, Python), and Cloud Infrastructure (AWS, Docker)."
        />
        <meta
          name="keywords"
          content="React, Next.js, Node.js, Python, AWS, Docker, MongoDB, Kubernetes, Tailwind, Flutter, Full-Stack Developer Skills"
        />
      </Helmet>

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .skill-card {
          animation: fadeSlideUp 0.55s ease both;
        }
        .skill-badge {
          animation: fadeSlideUp 0.4s ease both;
        }
        .globe-container {
          animation: fadeIn 1s ease both;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px; 
          max-width: 1280px; 
          margin: 0 auto;
        }
        
        @media (max-width: 1024px) {
          .skills-grid { 
            gap: 24px;
            max-width: 900px; 
          } 
        }

        @media (max-width: 700px) {
          .skills-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <main
        style={{
          minHeight: "100vh",
          background: "#04081A",
          position: "relative",
          overflow: "hidden",
          padding: "60px 24px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
            backgroundSize: "44px 44px",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "25%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "700px",
            height: "700px",
            background:
              "radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        <section style={{ position: "relative", zIndex: 10 }}>
          <div
            className="globe-container"
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "40px",
            }}
          >
            <IconCloudDemo />
          </div>

          <div className="skills-grid">
            {skillCategories.map((cat, i) => (
              <SkillCard key={i} index={i} {...cat} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default SkillsSection;
