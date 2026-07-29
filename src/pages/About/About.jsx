import { Helmet } from "react-helmet-async";
import HeroImg from "@/assets/images/Asif.jpg";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Asif A Khuda | Software Engineer & Problem Solver</title>
        <meta
          name="description"
          content="Learn more about Asif A Khuda, a Full-Stack Developer at Arklab AI, competitive programmer, and CSE student specializing in the MERN stack and AI integrations."
        />
      </Helmet>

      <section id="about" className="py-16 md:py-32 text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white leading-tight">
            Full-Stack Engineer, Problem Solver, AI Innovator
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent hover:shadow-[0_0_2rem_-0.5rem_#60A5FA] transition-shadow duration-500">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block w-full h-auto object-cover"
                  alt="Portrait of Asif A Khuda, Full-Stack Developer"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            <div className="relative space-y-4">
              <p className="text-gray-300 leading-relaxed">
                Hello! I'm Asif A Khuda, a Full-Stack Developer currently
                engineering high-performance solutions at{" "}
                <a
                  href="https://arklabai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Arklab AI website link"
                  className="text-blue-400 hover:text-blue-300 underline underline-offset-4 transition-colors"
                >
                  Arklab AI
                </a>
                . I specialize in the MERN stack, Next.js, and integrating
                machine learning models into scalable web applications. <br />
                <br />
                As a Computer Science and Engineering student at Ahsanullah
                University of Science and Technology, my foundation is built on
                rigorous algorithmic thinking. I actively participate in
                competitive programming, having solved over 300 problems across
                platforms like Codeforces and LeetCode, and securing 1st place
                at the AUST CSE Carnival.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-blue-500 pl-6 bg-blue-900/10 py-4 pr-4 rounded-r-xl backdrop-blur-sm">
                  <p className="text-gray-200 italic leading-relaxed">
                    "From slashing execution latency in cryptocurrency trading
                    bots to architecting intelligent disaster response
                    platforms, I thrive on solving complex problems. I am
                    dedicated to building secure, user-centric systems that
                    provide automated insights and real value."
                  </p>

                  <div className="mt-4 space-y-3">
                    <cite className="flex items-center gap-2 font-medium text-blue-400 not-italic">
                      <div className="w-6 h-[1px] bg-blue-400"></div>
                      Asif A Khuda
                    </cite>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
