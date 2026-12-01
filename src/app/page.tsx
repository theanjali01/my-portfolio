import Link from "next/link";

const projects = [
  {
    title: "Personal Journal",
    description: "A travel and lifestyle blog built with Next.js, featuring MDX content, dark mode, and a custom CMS.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    link: "https://journal.anjalishrestha.com.np",
  },
  {
    title: "FitFlow",
    description: "A fitness tracking application with workout logging, progress charts, and Google authentication.",
    tech: ["Next.js", "Firebase", "React", "Tailwind"],
    link: "https://github.com/theanjali01/fitflow-gym-app",
  },
];

const skills = [
  "JavaScript", "TypeScript", "React", "Next.js",
  "Node.js", "PostgreSQL", "MongoDB", "Tailwind CSS",
  "Git", "Vercel", "Firebase", "REST APIs"
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <span className="text-xl font-light">
            anjali<span className="text-teal-400">.</span>
          </span>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center px-6">
        <div className="max-w-5xl mx-auto w-full">
          <p className="text-teal-400 text-sm tracking-widest uppercase mb-4">
            Software Developer
          </p>
          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6">
            Hi, I'm <span className="text-teal-400">Anjali</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-2xl mb-10 leading-relaxed">
            I build web applications and digital experiences. Currently crafting things with React, Next.js, and a lot of curiosity.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#work"
              className="px-6 py-3 bg-teal-400 text-black rounded-full text-sm font-medium hover:bg-teal-300 transition-colors"
            >
              View my work
            </a>
            <a
              href="https://journal.anjalishrestha.com.np"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white/20 rounded-full text-sm hover:bg-white/5 transition-colors"
            >
              Read my journal →
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-6 bg-[#111]">
        <div className="max-w-5xl mx-auto">
          <p className="text-teal-400 text-sm tracking-widest uppercase mb-4">About</p>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-6">
                A developer based in Nepal
              </h2>
              <p className="text-white/60 leading-relaxed mb-4">
                I'm a software developer who loves building things for the web. I enjoy turning ideas into real, functional applications that people can use.
              </p>
              <p className="text-white/60 leading-relaxed">
                When I'm not coding, you'll find me exploring the mountains of Nepal, writing in my journal, or learning something new. I believe in continuous growth and creating work that matters.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-teal-400 text-sm tracking-widest uppercase mb-4">Work</p>
          <h2 className="text-3xl md:text-4xl font-light mb-12">
            Selected Projects
          </h2>
          <div className="grid gap-8">
            {projects.map((project, i) => (
              <a
                key={i}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-8 bg-[#111] border border-white/5 rounded-2xl hover:border-teal-400/30 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-medium group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-white/40 group-hover:text-teal-400 transition-colors">↗</span>
                </div>
                <p className="text-white/60 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs text-white/40 bg-white/5 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Teaser */}
      <section className="py-32 px-6 bg-[#111]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-teal-400 text-sm tracking-widest uppercase mb-4">Journal</p>
          <h2 className="text-3xl md:text-4xl font-light mb-6">
            I write about life, travel & code
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            Thoughts on building software, exploring Nepal, and everything in between.
          </p>
          <a
            href="https://journal.anjalishrestha.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-medium hover:bg-white/90 transition-colors"
          >
            Visit my journal
            <span>→</span>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-teal-400 text-sm tracking-widest uppercase mb-4">Contact</p>
          <h2 className="text-3xl md:text-4xl font-light mb-6">
            Let's work together
          </h2>
          <p className="text-white/60 max-w-xl mb-10">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of something great.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:hello@anjalishrestha.com.np"
              className="px-6 py-3 bg-teal-400 text-black rounded-full text-sm font-medium hover:bg-teal-300 transition-colors"
            >
              Say hello
            </a>
            <a
              href="https://linkedin.com/in/theanjali01"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white/20 rounded-full text-sm hover:bg-white/5 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/theanjali01"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white/20 rounded-full text-sm hover:bg-white/5 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://instagram.com/anjj_kkk"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white/20 rounded-full text-sm hover:bg-white/5 transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Anjali Shrestha</p>
          <p>Made in Nepal</p>
        </div>
      </footer>
    </div>
  );
}
