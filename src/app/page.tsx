"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 500);
  }, []);

  return (
    <div className={`min-h-screen bg-[#0a0a0a] text-white transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>

      {/* Fixed Navigation Dots */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {['intro', 'about', 'work', 'connect'].map((section, i) => (
          <a
            key={section}
            href={`#${section}`}
            className={`w-3 h-3 rounded-full border-2 border-teal-400 transition-all hover:scale-125 ${activeSection === i ? 'bg-teal-400' : 'bg-transparent'}`}
            aria-label={section}
          />
        ))}
      </nav>

      {/* Hero Section */}
      <section id="intro" className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24">
        <div className="max-w-5xl">
          <p className="text-teal-400 font-mono text-sm md:text-base mb-4 tracking-wider">
            // SOFTWARE DEVELOPER
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8">
            TURNING
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500">
              CODE
            </span>
            <br />
            INTO CRAFT<span className="text-teal-400">.</span>
          </h1>
          <p className="text-white/50 text-lg md:text-xl max-w-xl mb-12 font-light">
            I build digital experiences that feel intentional,
            look beautiful, and actually work.
          </p>
          <div className="flex gap-6 items-center">
            <a
              href="#work"
              className="group flex items-center gap-3 text-sm font-mono uppercase tracking-wider hover:text-teal-400 transition-colors"
            >
              <span className="w-12 h-[1px] bg-white/30 group-hover:w-20 group-hover:bg-teal-400 transition-all" />
              See my work
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center px-8 md:px-16 lg:px-24 py-32">
        <div className="max-w-6xl w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-teal-400 font-mono text-sm mb-4 tracking-wider">// ABOUT</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                I'M ANJALI<span className="text-teal-400">,</span>
                <br />
                <span className="text-white/40">A DEVELOPER</span>
                <br />
                FROM NEPAL<span className="text-teal-400">.</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                I write code that solves problems. I design interfaces that people enjoy using.
                I believe in building things with purpose—not just features, but experiences.
              </p>
              <p className="text-white/40 text-lg leading-relaxed">
                When I'm away from the screen, I'm probably somewhere in the mountains,
                writing in my journal, or learning something new.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-3xl border border-white/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">👩‍💻</div>
                  <p className="text-white/40 font-mono text-sm">[ your photo here ]</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-teal-400/30 rounded-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-purple-400/20 rounded-2xl" />
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mt-24 pt-16 border-t border-white/5">
            <p className="text-white/30 font-mono text-sm mb-6 tracking-wider">// TOOLS I USE</p>
            <div className="flex flex-wrap gap-4">
              {["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "Git", "Vercel"].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 border border-white/10 rounded-full text-white/60 text-sm hover:border-teal-400/50 hover:text-teal-400 transition-all cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="min-h-screen px-8 md:px-16 lg:px-24 py-32">
        <div className="max-w-6xl mx-auto">
          <p className="text-teal-400 font-mono text-sm mb-4 tracking-wider">// WORK</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            SELECTED<br />
            <span className="text-white/40">PROJECTS</span><span className="text-teal-400">.</span>
          </h2>

          <div className="space-y-8">
            {/* Project 1 */}
            <a
              href="https://journal.anjalishrestha.com.np"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-8 md:p-12 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/5 rounded-2xl hover:border-teal-400/30 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="text-teal-400 font-mono text-sm mb-2">01</p>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-teal-400 transition-colors">
                    Personal Journal
                  </h3>
                  <p className="text-white/50">
                    A space for thoughts, travel stories, and life updates. Built with Next.js and PostgreSQL.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-white/30 group-hover:text-teal-400 transition-colors">
                  <span className="font-mono text-sm uppercase tracking-wider">Visit</span>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </a>

            {/* Project 2 */}
            <a
              href="https://github.com/theanjali01/fitflow-gym-app"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-8 md:p-12 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/5 rounded-2xl hover:border-teal-400/30 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="text-teal-400 font-mono text-sm mb-2">02</p>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-teal-400 transition-colors">
                    FitFlow
                  </h3>
                  <p className="text-white/50">
                    Fitness tracking app with workout logging, progress charts, and authentication.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-white/30 group-hover:text-teal-400 transition-colors">
                  <span className="font-mono text-sm uppercase tracking-wider">GitHub</span>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section id="connect" className="min-h-screen flex items-center px-8 md:px-16 lg:px-24 py-32">
        <div className="max-w-4xl">
          <p className="text-teal-400 font-mono text-sm mb-4 tracking-wider">// CONNECT</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            LET'S BUILD
            <br />
            SOMETHING
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
              TOGETHER
            </span><span className="text-white">.</span>
          </h2>
          <p className="text-white/50 text-lg md:text-xl mb-12 max-w-xl">
            Got a project in mind? Want to collaborate? Or just want to say hi?
            I'd love to hear from you.
          </p>

          <div className="flex flex-wrap gap-6">
            <a
              href="mailto:hello@anjalishrestha.com.np"
              className="group flex items-center gap-3 px-6 py-4 bg-teal-400 text-black font-semibold rounded-full hover:bg-teal-300 transition-all"
            >
              Say Hello
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="https://linkedin.com/in/theanjali01"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 border border-white/20 rounded-full hover:border-teal-400 hover:text-teal-400 transition-all"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/theanjali01"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 border border-white/20 rounded-full hover:border-teal-400 hover:text-teal-400 transition-all"
            >
              GitHub
            </a>
            <a
              href="https://instagram.com/anjj_kkk"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 border border-white/20 rounded-full hover:border-teal-400 hover:text-teal-400 transition-all"
            >
              Instagram
            </a>
          </div>

          {/* Journal CTA */}
          <div className="mt-24 p-8 border border-white/5 rounded-2xl bg-gradient-to-r from-teal-500/5 to-transparent">
            <p className="text-white/40 font-mono text-sm mb-2">// ALSO CHECK OUT</p>
            <a
              href="https://journal.anjalishrestha.com.np"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4"
            >
              <span className="text-2xl font-bold group-hover:text-teal-400 transition-colors">
                My Journal
              </span>
              <span className="text-teal-400 group-hover:translate-x-2 transition-transform">→</span>
            </a>
            <p className="text-white/40 mt-2">Where I write about life, travel, and everything in between.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-16 lg:px-24 py-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 font-mono text-sm">
            © {new Date().getFullYear()} ANJALI SHRESTHA
          </p>
          <p className="text-white/20 font-mono text-sm">
            MADE IN NEPAL 🇳🇵
          </p>
        </div>
      </footer>
    </div>
  );
}
