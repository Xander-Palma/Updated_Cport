import { ArrowDown } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const skillGroups = [
  {
    title: "Frontend",
    description: "Design systems, layouts, and interactions that feel polished and predictable.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Backend",
    description: "Build stable data flows, API integrations, and performance-minded page logic.",
    skills: ["Node.js", "Express", "Firebase", "REST APIs"],
  },
  {
    title: "Tools",
    description: "Use workflow tools that speed delivery, versioning, and collaboration.",
    skills: ["Figma", "Git", "Vite", "VS Code"],
  },
];

const Index = () => {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-background text-foreground">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-slate-300/30 to-transparent" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
                BSIT Student | Web Developer | UI/UX Enthusiast
              </p>
              <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Hi, I’m Frank. I design polished digital experiences with clarity and purpose.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                I build modern websites that feel intuitive, accessible, and calm through a purposeful gray palette, clear content hierarchy, and responsive interaction.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button asChild>
                  <a href="#skills" aria-label="View my skills">View My Skills</a>
                </Button>
                <Button asChild variant="secondary">
                  <a href="/resume.pdf" target="_blank" rel="noreferrer" aria-label="Download my resume">
                    Download Resume
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
                <img
                  src="/images/profile.jpg"
                  alt="Frank Cagadas at work"
                  className="h-[420px] w-full object-cover grayscale-[0.02]"
                />
                <div className="space-y-4 px-6 py-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Personal brand update</p>
                  <h2 className="text-2xl font-semibold text-slate-950">A calm, professional gray palette for better focus.</h2>
                  <p className="text-sm leading-6 text-slate-600">
                    The page now leads with a clear headline, accessible CTAs, and a strong visual hierarchy across mobile and desktop.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex justify-center">
            <a href="#skills" className="scroll-indicator" aria-label="Scroll to skills section">
              <span className="sr-only">Scroll down</span>
              <ArrowDown className="h-5 w-5 text-slate-700" />
            </a>
          </div>
        </div>
      </section>

      <section id="skills" className="border-t border-slate-200/80 bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">Skills</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Skills organized for real impact.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
              I group the tools I use most in order to highlight core expertise, backend reliability, and workflow support.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article key={group.title} className="skill-card">
                <h3 className="mb-3 text-xl font-semibold text-slate-950">{group.title}</h3>
                <p className="mb-6 text-sm leading-6 text-slate-600">{group.description}</p>
                <div className="grid gap-3">
                  {group.skills.map((skill, index) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold ${
                        index === 0 ? "bg-slate-950 text-white shadow-sm" : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  );
};

export default Index;

