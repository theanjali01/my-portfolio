import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[140px] md:auto-rows-[180px]">

          {/* Hero - Large card */}
          <div className="col-span-2 row-span-2 bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-3xl p-8 flex flex-col justify-between border border-white/5">
            <div>
              <p className="text-teal-400 text-sm font-medium mb-2">Software Developer</p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Hi, I'm Anjali<span className="text-teal-400">.</span>
              </h1>
            </div>
            <p className="text-white/60 text-lg">
              Building web apps & digital experiences from Nepal
            </p>
          </div>

          {/* Profile Image */}
          <div className="col-span-1 row-span-2 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center text-6xl">
              👩‍💻
            </div>
          </div>

          {/* Journal Link */}
          <a
            href="https://journal.anjalishrestha.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1 row-span-1 bg-[#1a1a1a] hover:bg-[#222] rounded-3xl p-6 flex flex-col justify-between border border-white/5 transition-all hover:border-teal-400/30 group"
          >
            <span className="text-2xl">✍️</span>
            <div>
              <p className="font-medium group-hover:text-teal-400 transition-colors">My Journal</p>
              <p className="text-white/40 text-sm">Travel & thoughts</p>
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/theanjali01"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1 row-span-1 bg-[#1a1a1a] hover:bg-[#222] rounded-3xl p-6 flex flex-col justify-between border border-white/5 transition-all hover:border-white/20 group"
          >
            <svg className="w-8 h-8 text-white/80" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            <div>
              <p className="font-medium">GitHub</p>
              <p className="text-white/40 text-sm">@theanjali01</p>
            </div>
          </a>

          {/* Skills */}
          <div className="col-span-2 row-span-1 bg-[#1a1a1a] rounded-3xl p-6 border border-white/5">
            <p className="text-white/40 text-sm mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind"].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-white/5 rounded-full text-sm text-white/70">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/theanjali01"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1 row-span-1 bg-[#0077b5] hover:bg-[#006399] rounded-3xl p-6 flex flex-col justify-between transition-all group"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            <div>
              <p className="font-medium">LinkedIn</p>
              <p className="text-white/70 text-sm">Connect</p>
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/anjj_kkk"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1 row-span-1 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 hover:opacity-90 rounded-3xl p-6 flex flex-col justify-between transition-all"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            <div>
              <p className="font-medium">Instagram</p>
              <p className="text-white/80 text-sm">@anjj_kkk</p>
            </div>
          </a>

          {/* Project 1 - Journal */}
          <a
            href="https://journal.anjalishrestha.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 row-span-1 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 hover:from-teal-500/20 hover:to-cyan-500/20 rounded-3xl p-6 border border-teal-500/20 flex items-center justify-between transition-all group"
          >
            <div>
              <p className="text-teal-400 text-sm mb-1">Featured Project</p>
              <p className="font-semibold text-xl">Personal Journal</p>
              <p className="text-white/50 text-sm">Next.js • PostgreSQL • Tailwind</p>
            </div>
            <span className="text-3xl group-hover:translate-x-2 transition-transform">→</span>
          </a>

          {/* Email */}
          <a
            href="mailto:hello@anjalishrestha.com.np"
            className="col-span-1 row-span-1 bg-[#1a1a1a] hover:bg-[#222] rounded-3xl p-6 flex flex-col justify-between border border-white/5 transition-all hover:border-teal-400/30 group"
          >
            <span className="text-2xl">📧</span>
            <div>
              <p className="font-medium group-hover:text-teal-400 transition-colors">Email me</p>
              <p className="text-white/40 text-sm">Let's talk</p>
            </div>
          </a>

          {/* Location */}
          <div className="col-span-1 row-span-1 bg-[#1a1a1a] rounded-3xl p-6 flex flex-col justify-between border border-white/5">
            <span className="text-2xl">📍</span>
            <div>
              <p className="font-medium">Nepal</p>
              <p className="text-white/40 text-sm">Based in</p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-white/30 text-sm">
          <p>© {new Date().getFullYear()} Anjali Shrestha</p>
        </footer>

      </div>
    </div>
  );
}
