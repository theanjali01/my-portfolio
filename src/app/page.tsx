"use client"
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";

const ReactPlayer = dynamic(() => import("react-player/lazy"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-white/50"></div>
    </div>
  )
});

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      {/* Video Background */}
      {isClient && (
        <ReactPlayer
          url="/comingsoon.mp4"
          width="100vw"
          height="100vh"
          loop
          playing
          playsinline
          muted
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
          }}
          config={{
            file: {
              attributes: {
                preload: "auto",
                style: {
                  objectFit: 'cover',
                  width: '100vw',
                  height: '100vh'
                }
              }
            }
          }}
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12">

        {/* Top - Logo/Name */}
        <header className="flex justify-between items-start">
          <div>
            <h1 className="text-white text-2xl md:text-3xl font-light tracking-tight">
              Anjali<span className="text-teal-400">.</span>
            </h1>
          </div>
          <nav className="flex gap-6">
            <a
              href="https://journal.anjalishrestha.com.np"
              className="text-white/70 hover:text-white text-sm tracking-wide transition-colors"
            >
              Journal
            </a>
            <a
              href="mailto:hello@anjalishrestha.com.np"
              className="text-white/70 hover:text-white text-sm tracking-wide transition-colors"
            >
              Contact
            </a>
          </nav>
        </header>

        {/* Center - Main Content */}
        <main className="flex-1 flex items-center">
          <div className="max-w-2xl">
            <p className="text-teal-400 text-sm tracking-widest uppercase mb-4">
              Developer & Wanderer
            </p>
            <h2 className="text-white text-4xl md:text-6xl font-light leading-tight mb-6">
              Building things,<br />
              exploring places.
            </h2>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-lg mb-8">
              Software developer by day, traveler by heart. I write code and chase mountains across Nepal.
            </p>
            <div className="flex gap-4">
              <a
                href="https://journal.anjalishrestha.com.np"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Read my journal
                <span>→</span>
              </a>
              <a
                href="https://github.com/theanjali01"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white rounded-full text-sm hover:bg-white/10 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </main>

        {/* Bottom - Social Links */}
        <footer className="flex justify-between items-end">
          <div className="flex gap-6">
            <a
              href="https://github.com/theanjali01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://instagram.com/anjjj_kkk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com/in/anjalishrestha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              LinkedIn
            </a>
          </div>
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Anjali Shrestha
          </p>
        </footer>
      </div>
    </div>
  );
}
