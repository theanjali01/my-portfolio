"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [bootText, setBootText] = useState<string[]>([]);

  const bootSequence = [
    "ANJALI_OS v1.0.0",
    "Loading modules...",
    "├── creativity.exe ✓",
    "├── code_skills.dll ✓",
    "├── coffee_dependency.sys ✓",
    "└── portfolio.app ✓",
    "",
    "All systems ready.",
    "Welcome, visitor."
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < bootSequence.length) {
        setBootText(prev => [...prev, bootSequence[i]]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setBooting(false), 800);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  if (booting) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-8">
        <div className="font-mono text-green-400 text-sm md:text-base">
          {bootText.map((line, i) => (
            <div key={i} className="mb-1">
              {line}
              {i === bootText.length - 1 && <span className="animate-pulse">█</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-400 selection:text-black">

      {/* Pac-Man Style Navigation */}
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
        {[
          { id: 'home', icon: '●' },
          { id: 'about', icon: '●' },
          { id: 'work', icon: '●' },
          { id: 'connect', icon: '●' },
        ].map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="text-yellow-400 text-xl hover:scale-150 transition-transform hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
            title={item.id}
          >
            {item.icon}
          </a>
        ))}
        {/* Pac-Man */}
        <div className="mt-4 text-2xl animate-bounce">
          🟡
        </div>
      </nav>

      {/* Scanlines Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, black 2px, black 4px)'
        }}
      />

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center justify-center px-8 relative overflow-hidden">
        {/* Pixel Grid Background */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        />

        <div className="text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 border-2 border-yellow-400 text-yellow-400 font-mono text-sm animate-pulse">
            PLAYER 1 READY
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight"
            style={{
              fontFamily: 'system-ui',
              textShadow: '4px 4px 0 #0ea5e9, 8px 8px 0 #8b5cf6'
            }}>
            ANJALI<span className="text-yellow-400">.</span>DEV
          </h1>

          <p className="font-mono text-green-400 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            {'>'} SOFTWARE DEVELOPER FROM NEPAL_
            <span className="animate-pulse">█</span>
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#work" className="group px-6 py-3 bg-yellow-400 text-black font-mono font-bold hover:bg-yellow-300 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(250,204,21,0.5)]">
              [VIEW WORK]
            </a>
            <a href="https://journal.anjalishrestha.com.np" target="_blank" rel="noopener noreferrer"
               className="px-6 py-3 border-2 border-cyan-400 text-cyan-400 font-mono font-bold hover:bg-cyan-400 hover:text-black transition-all">
              [READ JOURNAL]
            </a>
          </div>
        </div>

        {/* Floating Pixels */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-yellow-400 animate-pulse" />
        <div className="absolute top-40 right-32 w-3 h-3 bg-cyan-400 animate-bounce" />
        <div className="absolute bottom-32 left-40 w-5 h-5 bg-purple-500 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-4 h-4 bg-green-400 animate-bounce" />
      </section>

      {/* About */}
      <section id="about" className="min-h-screen flex items-center px-8 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <div className="mb-8 font-mono text-yellow-400">
            {'>'} cat about.txt
          </div>

          <div className="border-2 border-white/20 p-8 md:p-12 relative">
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-yellow-400 -translate-x-1 -translate-y-1" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-yellow-400 translate-x-1 -translate-y-1" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-yellow-400 -translate-x-1 translate-y-1" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-yellow-400 translate-x-1 translate-y-1" />

            <h2 className="text-3xl md:text-4xl font-black mb-6"
              style={{ textShadow: '3px 3px 0 #0ea5e9' }}>
              ABOUT ME
            </h2>

            <div className="space-y-4 text-white/80 font-mono leading-relaxed">
              <p>
                <span className="text-cyan-400">const</span> anjali = {'{'}
              </p>
              <p className="pl-6">
                <span className="text-purple-400">role</span>: <span className="text-green-400">"Software Developer"</span>,
              </p>
              <p className="pl-6">
                <span className="text-purple-400">location</span>: <span className="text-green-400">"Nepal 🇳🇵"</span>,
              </p>
              <p className="pl-6">
                <span className="text-purple-400">skills</span>: [<span className="text-yellow-400">"React"</span>, <span className="text-yellow-400">"Next.js"</span>, <span className="text-yellow-400">"TypeScript"</span>, <span className="text-yellow-400">"Node.js"</span>],
              </p>
              <p className="pl-6">
                <span className="text-purple-400">loves</span>: [<span className="text-yellow-400">"Clean Code"</span>, <span className="text-yellow-400">"Mountains"</span>, <span className="text-yellow-400">"Learning"</span>]
              </p>
              <p>{'}'}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'PROJECTS', value: '10+' },
              { label: 'SKILLS', value: '12+' },
              { label: 'COFFEES', value: '∞' },
              { label: 'BUGS FIXED', value: '999' },
            ].map((stat) => (
              <div key={stat.label} className="border border-white/20 p-4 text-center hover:border-yellow-400 transition-colors">
                <div className="text-2xl md:text-3xl font-black text-yellow-400">{stat.value}</div>
                <div className="text-xs font-mono text-white/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="min-h-screen px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 font-mono text-yellow-400">
            {'>'} ls projects/
          </div>

          <h2 className="text-3xl md:text-4xl font-black mb-12"
            style={{ textShadow: '3px 3px 0 #8b5cf6' }}>
            MY PROJECTS
          </h2>

          <div className="space-y-6">
            {[
              {
                name: 'journal.anjalishrestha.com.np',
                desc: 'Personal blog & travel journal',
                tech: 'Next.js • PostgreSQL • Tailwind',
                link: 'https://journal.anjalishrestha.com.np',
                color: 'cyan'
              },
              {
                name: 'fitflow-gym-app',
                desc: 'Fitness tracking application',
                tech: 'Next.js • Firebase • React',
                link: 'https://github.com/theanjali01/fitflow-gym-app',
                color: 'purple'
              }
            ].map((project, i) => (
              <a
                key={i}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block border-2 border-white/20 p-6 hover:border-${project.color}-400 transition-all hover:translate-x-2`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-yellow-400 text-sm mb-1">0{i + 1}</div>
                    <h3 className={`text-xl md:text-2xl font-bold mb-2 group-hover:text-${project.color}-400 transition-colors`}>
                      {project.name}
                    </h3>
                    <p className="text-white/60 mb-2">{project.desc}</p>
                    <p className="font-mono text-xs text-white/40">{project.tech}</p>
                  </div>
                  <span className={`text-2xl group-hover:translate-x-2 transition-transform text-${project.color}-400`}>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="min-h-screen flex items-center px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 font-mono text-yellow-400">
            {'>'} ./connect.sh
          </div>

          <h2 className="text-4xl md:text-6xl font-black mb-6"
            style={{ textShadow: '4px 4px 0 #0ea5e9, 8px 8px 0 #8b5cf6' }}>
            GAME OVER?
          </h2>
          <h3 className="text-2xl md:text-3xl font-black text-yellow-400 mb-8">
            LET'S START A NEW LEVEL!
          </h3>

          <p className="font-mono text-white/60 mb-12 max-w-md mx-auto">
            Ready to collaborate on your next project? Insert coin to continue...
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a href="mailto:hello@anjalishrestha.com.np"
               className="px-8 py-4 bg-yellow-400 text-black font-mono font-bold hover:scale-105 transition-transform hover:shadow-[0_0_30px_rgba(250,204,21,0.5)]">
              [INSERT COIN] 📧
            </a>
            <a href="https://linkedin.com/in/theanjali01" target="_blank" rel="noopener noreferrer"
               className="px-6 py-4 border-2 border-blue-500 text-blue-500 font-mono font-bold hover:bg-blue-500 hover:text-white transition-all">
              LINKEDIN
            </a>
            <a href="https://github.com/theanjali01" target="_blank" rel="noopener noreferrer"
               className="px-6 py-4 border-2 border-white text-white font-mono font-bold hover:bg-white hover:text-black transition-all">
              GITHUB
            </a>
            <a href="https://instagram.com/anjj_kkk" target="_blank" rel="noopener noreferrer"
               className="px-6 py-4 border-2 border-pink-500 text-pink-500 font-mono font-bold hover:bg-pink-500 hover:text-white transition-all">
              INSTAGRAM
            </a>
          </div>

          {/* Journal Link */}
          <div className="mt-16 p-6 border-2 border-dashed border-cyan-400/50">
            <p className="font-mono text-cyan-400 mb-2">BONUS LEVEL UNLOCKED!</p>
            <a href="https://journal.anjalishrestha.com.np" target="_blank" rel="noopener noreferrer"
               className="text-xl font-bold hover:text-yellow-400 transition-colors">
              Read My Journal →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-sm text-white/40">
          <p>© {new Date().getFullYear()} ANJALI SHRESTHA</p>
          <p className="flex items-center gap-2">
            MADE WITH <span className="text-red-500 animate-pulse">♥</span> IN NEPAL
          </p>
        </div>
      </footer>
    </div>
  );
}
