"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [typedText, setTypedText] = useState("");
  const fullText = "SOFTWARE DEVELOPER FROM NEPAL_";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  const skills = [
    { name: "React", color: "text-cyan-400" },
    { name: "Next.js", color: "text-white" },
    { name: "TypeScript", color: "text-blue-400" },
    { name: "Node.js", color: "text-green-400" },
    { name: "Python", color: "text-yellow-400" },
    { name: "PostgreSQL", color: "text-blue-300" },
    { name: "Tailwind", color: "text-cyan-300" },
    { name: "Git", color: "text-orange-400" },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-400 selection:text-black">

      {/* Scanlines Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.02]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, black 2px, black 4px)'
        }}
      />

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center justify-center px-8 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-0 -right-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute -bottom-40 left-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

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

          <p className="font-mono text-green-400 text-lg md:text-xl mb-8 max-w-xl mx-auto h-8">
            {'>'} {typedText}
            <span className="animate-pulse">█</span>
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#work" className="group px-6 py-3 bg-yellow-400 text-black font-mono font-bold hover:bg-yellow-300 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(250,204,21,0.5)]">
              [VIEW WORK]
            </a>
            <a href="#connect"
               className="px-6 py-3 border-2 border-cyan-400 text-cyan-400 font-mono font-bold hover:bg-cyan-400 hover:text-black transition-all">
              [CONTACT ME]
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-white/50 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        {/* Floating Pixels */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-yellow-400 animate-pulse" />
        <div className="absolute top-40 right-32 w-3 h-3 bg-cyan-400 animate-bounce" />
        <div className="absolute bottom-32 left-40 w-5 h-5 bg-purple-500 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-4 h-4 bg-green-400 animate-bounce" />
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 md:px-12 lg:px-20 border-y border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 font-mono text-yellow-400 text-center">
            {'>'} cat skills.json
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, i) => (
              <div
                key={skill.name}
                className={`px-6 py-3 border border-white/20 font-mono text-sm hover:border-yellow-400 hover:scale-110 transition-all cursor-default ${skill.color}`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-4xl w-full">
          <div className="mb-8 font-mono text-yellow-400">
            {'>'} cat about.txt
          </div>

          <div className="border-2 border-white/20 p-8 md:p-12 relative hover:border-yellow-400/50 transition-colors">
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
                <span className="text-purple-400">role</span>: <span className="text-green-400">&quot;Software Developer&quot;</span>,
              </p>
              <p className="pl-6">
                <span className="text-purple-400">location</span>: <span className="text-green-400">&quot;Nepal 🇳🇵&quot;</span>,
              </p>
              <p className="pl-6">
                <span className="text-purple-400">education</span>: <span className="text-green-400">&quot;Computer Science&quot;</span>,
              </p>
              <p className="pl-6">
                <span className="text-purple-400">interests</span>: [<span className="text-yellow-400">&quot;Web Dev&quot;</span>, <span className="text-yellow-400">&quot;UI/UX&quot;</span>, <span className="text-yellow-400">&quot;Open Source&quot;</span>],
              </p>
              <p className="pl-6">
                <span className="text-purple-400">loves</span>: [<span className="text-yellow-400">&quot;Clean Code&quot;</span>, <span className="text-yellow-400">&quot;Mountains&quot;</span>, <span className="text-yellow-400">&quot;Learning&quot;</span>]
              </p>
              <p>{'}'}</p>
            </div>

            <p className="mt-8 text-white/60 leading-relaxed">
              I&apos;m a passionate developer who loves building beautiful, functional web applications.
              When I&apos;m not coding, you&apos;ll find me exploring the mountains of Nepal or learning something new.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'PROJECTS', value: '10+' },
              { label: 'SKILLS', value: '12+' },
              { label: 'COFFEES', value: '∞' },
              { label: 'BUGS FIXED', value: '999' },
            ].map((stat) => (
              <div key={stat.label} className="border border-white/20 p-4 text-center hover:border-yellow-400 hover:scale-105 transition-all group">
                <div className="text-2xl md:text-3xl font-black text-yellow-400 group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-xs font-mono text-white/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Currently Section */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 font-mono text-yellow-400 text-center">
            {'>'} ./status.sh
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-green-400/30 p-6 hover:border-green-400 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="font-mono text-green-400 text-sm">CURRENTLY LEARNING</span>
              </div>
              <ul className="space-y-2 text-white/70 font-mono text-sm">
                <li>→ Advanced TypeScript patterns</li>
                <li>→ System Design</li>
                <li>→ Cloud Architecture (AWS)</li>
              </ul>
            </div>

            <div className="border border-cyan-400/30 p-6 hover:border-cyan-400 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <span className="font-mono text-cyan-400 text-sm">CURRENTLY BUILDING</span>
              </div>
              <ul className="space-y-2 text-white/70 font-mono text-sm">
                <li>→ Portfolio website (this!)</li>
                <li>→ Open source contributions</li>
                <li>→ Side projects</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-4xl w-full">
          <div className="mb-8 font-mono text-yellow-400">
            {'>'} ls projects/
          </div>

          <h2 className="text-3xl md:text-4xl font-black mb-12"
            style={{ textShadow: '3px 3px 0 #8b5cf6' }}>
            MY PROJECTS
          </h2>

          <div className="space-y-6">
            {/* Project 1 - Cyan theme */}
            <a
              href="https://journal.anjalishrestha.com.np"
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-2 border-white/20 p-6 hover:border-cyan-400 transition-all hover:translate-x-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-yellow-400 text-sm mb-1">01</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                    journal.anjalishrestha.com.np
                  </h3>
                  <p className="text-white/60 mb-3">Personal blog & travel journal where I share my adventures and thoughts.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-cyan-400/10 text-cyan-400 text-xs font-mono">Next.js</span>
                    <span className="px-2 py-1 bg-cyan-400/10 text-cyan-400 text-xs font-mono">PostgreSQL</span>
                    <span className="px-2 py-1 bg-cyan-400/10 text-cyan-400 text-xs font-mono">Tailwind</span>
                  </div>
                </div>
                <span className="text-2xl group-hover:translate-x-2 transition-transform text-cyan-400">→</span>
              </div>
            </a>

            {/* Project 2 - Purple theme */}
            <a
              href="https://github.com/theanjali01/fitflow-gym-app"
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-2 border-white/20 p-6 hover:border-purple-400 transition-all hover:translate-x-2 hover:shadow-[0_0_30px_rgba(192,132,252,0.1)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-yellow-400 text-sm mb-1">02</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                    fitflow-gym-app
                  </h3>
                  <p className="text-white/60 mb-3">Fitness tracking application to help users achieve their health goals.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-purple-400/10 text-purple-400 text-xs font-mono">React</span>
                    <span className="px-2 py-1 bg-purple-400/10 text-purple-400 text-xs font-mono">Firebase</span>
                    <span className="px-2 py-1 bg-purple-400/10 text-purple-400 text-xs font-mono">Node.js</span>
                  </div>
                </div>
                <span className="text-2xl group-hover:translate-x-2 transition-transform text-purple-400">→</span>
              </div>
            </a>

            {/* Project 3 - Green theme - This portfolio */}
            <div className="border-2 border-white/20 p-6 border-dashed opacity-70">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-yellow-400 text-sm mb-1">03</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 text-green-400">
                    anjalishrestha.com.np
                  </h3>
                  <p className="text-white/60 mb-3">This retro-styled portfolio website you&apos;re viewing right now!</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-green-400/10 text-green-400 text-xs font-mono">Next.js</span>
                    <span className="px-2 py-1 bg-green-400/10 text-green-400 text-xs font-mono">TypeScript</span>
                    <span className="px-2 py-1 bg-green-400/10 text-green-400 text-xs font-mono">Tailwind</span>
                  </div>
                </div>
                <span className="text-sm font-mono text-green-400 border border-green-400 px-2 py-1">LIVE</span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://github.com/theanjali01"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-white/50 hover:text-yellow-400 transition-colors"
            >
              View more on GitHub →
            </a>
          </div>
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-4xl w-full text-center">
          <div className="mb-8 font-mono text-yellow-400">
            {'>'} ./connect.sh
          </div>

          <h2 className="text-4xl md:text-6xl font-black mb-6"
            style={{ textShadow: '4px 4px 0 #0ea5e9, 8px 8px 0 #8b5cf6' }}>
            GAME OVER?
          </h2>
          <h3 className="text-2xl md:text-3xl font-black text-yellow-400 mb-8">
            LET&apos;S START A NEW LEVEL!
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
          <div className="mt-16 p-6 border-2 border-dashed border-cyan-400/50 hover:border-cyan-400 transition-colors">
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
