const projects = [
  {
    number: "01",
    type: "Agentic AI · Observability · 2026",
    name: "Agentic Observability",
    description:
      "An AI incident investigator for Kubernetes: Alertmanager events trigger a tool-using agent that queries Prometheus, searches runbook memory, and surfaces a root-cause hypothesis.",
    tags: ["Kubernetes", "Prometheus", "FastAPI", "OpenAI Agents"],
    href: "https://github.com/HARSH-17177/Agentic-Observability-Platform",
    demo: "https://www.linkedin.com/posts/harsh-gupta-589916216_kubernetes-devops-homelab-ugcPost-7492638590544523264-2JWn/",
    tone: "from-[#26352c] via-[#131a1c] to-[#101115]",
    mark: "AO",
  },
  {
    number: "02",
    type: "AI assistant · 2026",
    name: "Agentic-Sidekick",
    description:
      "A browser-powered AI co-worker that plans tasks, searches the web, and uses browser and filesystem tools, with human approval for sensitive steps.",
    tags: ["LangGraph", "MCP", "Playwright", "Gradio"],
    href: "https://github.com/HARSH-17177/Agentic-Sidekick",
    tone: "from-[#303c2a] via-[#17211d] to-[#101115]",
    mark: "S",
  },
  {
    number: "03",
    type: "Multi-agent research · 2026",
    name: "Deep Research",
    description:
      "A multi-agent workflow that plans web searches, investigates with a browser, synthesizes a structured report, and delivers it by email or notification.",
    tags: ["OpenAI Agents SDK", "Python", "Playwright MCP"],
    href: "https://github.com/HARSH-17177/Deep_Research",
    tone: "from-[#253044] via-[#171d2a] to-[#101115]",
    mark: "DR",
  },
  {
    number: "04",
    type: "Local AI · Retrieval augmented generation",
    name: "ContentQuery AI",
    description:
      "A local-model research tool that indexes web articles with Ollama and FAISS, then answers questions with source-backed retrieval.",
    tags: ["Ollama", "LangChain", "FAISS", "Streamlit"],
    href: "https://github.com/HARSH-17177/ContentQuery_AI",
    tone: "from-[#40352c] via-[#211b1a] to-[#111114]",
    mark: "CQ",
  },
  {
    number: "05",
    type: "Mobile · Ride booking · 2023",
    name: "Namma Yatri",
    description:
      "A Flutter ride-booking app that connects nearby drivers and riders with live location sharing, Firebase, and direct call or WhatsApp contact.",
    tags: ["Flutter", "Dart", "Firebase"],
    href: "https://github.com/HARSH-17177/nama_yatri",
    tone: "from-[#253b42] via-[#172329] to-[#101115]",
    mark: "NY",
  },
];

const experience = [
  {
    role: "DevOps Engineer",
    company: "Eurofins IT Delivery Center",
    date: "June 2024 — Present",
    location: "Bengaluru, India",
    details: [
      "Manage application and server deployments, supporting zero-downtime rollouts and reliable release cycles.",
      "Build reusable PowerShell and Bash automation to reduce repetitive operational work.",
      "Use Azure services and Azure DevOps pipelines for end-to-end release management.",
      "Helped migrate on-premises applications to Azure and automate deployment workflows.",
    ],
  },
  {
    role: "SDE Intern",
    company: "VaidhyaMegha",
    date: "May 2023 — October 2023",
    location: "Remote",
    details: [
      "Built backend services with Elasticsearch, FastAPI, and Spring Boot.",
      "Improved full-text search through efficient Elasticsearch queries.",
      "Optimized indexing and database interactions to improve API response times.",
    ],
  },
  {
    role: "DevOps Intern",
    company: "Braneenterprises",
    date: "October 2022 — January 2023",
    location: "Bengaluru, India",
    details: [
      "Implemented Jenkins CI/CD pipelines integrated with AWS Lambda.",
      "Created Python scripts for health monitoring and system diagnostics.",
      "Connected Git webhooks and notification channels to streamline deployments.",
    ],
  },
];

const skillGroups = [
  {
    label: "Cloud & infrastructure",
    skills: ["Azure", "AKS", "ACR", "AWS", "EKS", "Kubernetes", "Docker", "Helm", "Kustomize"],
  },
  {
    label: "Delivery & automation",
    skills: ["Azure DevOps", "Jenkins", "GitHub Actions", "Octopus Deploy", "Ansible", "Vault", "Bash", "PowerShell"],
  },
  {
    label: "AI & backend",
    skills: ["Python", "LangChain", "LangGraph", "OpenAI Agents SDK", "MCP", "FastAPI", "Java", "Spring Boot"],
  },
  {
    label: "Observability & data",
    skills: ["Prometheus", "Alertmanager", "Grafana", "PostgreSQL", "Redis", "pgvector", "Elasticsearch"],
  },
];

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-24 relative z-20 bg-[#090b0f] px-6 pb-24 pt-24 sm:px-10 sm:pb-32 sm:pt-36 lg:px-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow mb-5 block text-[#c5f467]">Selected work · 2023—26</span>
            <h2 className="max-w-3xl text-5xl font-medium leading-[0.95] tracking-[-0.075em] sm:text-7xl">
              Reliable systems.
              <br />
              Useful intelligence<span className="text-[#c5f467]">.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/55">
            Cloud platforms, developer workflows, and AI agents built to solve
            practical problems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.number}
              className={`group relative min-h-[410px] overflow-hidden rounded-[1.4rem] border border-white/[0.09] bg-white/[0.025] p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-[#c5f467]/40 hover:shadow-[0_20px_80px_-40px_rgba(197,244,103,0.28)] sm:min-h-[450px] sm:p-8 ${
                index === 0 ? "md:col-span-2 md:min-h-[470px]" : ""
              }`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.tone} opacity-80 transition duration-700 group-hover:scale-[1.03]`}
              />
              <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_65%_35%,rgba(255,255,255,0.15),transparent_38%)]" />
              <div
                className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${
                  index === 0 ? "md:justify-end md:pr-[10%]" : ""
                }`}
              >
                <span className="select-none text-[10rem] font-semibold leading-none tracking-[-0.14em] text-white/[0.055] transition duration-700 group-hover:scale-110 group-hover:text-[#c5f467]/[0.09] sm:text-[14rem]">
                  {project.mark}
                </span>
              </div>
              <div className="relative z-10 flex min-h-[350px] flex-col justify-between sm:min-h-[385px]">
                <div className="flex items-start justify-between gap-4">
                  <span className="eyebrow">{project.type}</span>
                  <span className="eyebrow text-white/35">{project.number}</span>
                </div>
                <div className="max-w-2xl">
                  <h3 className="text-3xl font-medium tracking-[-0.07em] sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.12em] text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold transition hover:border-[#c5f467] hover:text-[#c5f467]"
                    >
                      View repository <span aria-hidden="true">↗</span>
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold transition hover:border-[#c5f467] hover:text-[#c5f467]"
                      >
                        Watch demo <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section id="experience" className="scroll-mt-24 mt-28 border-t border-white/10 pt-20 sm:mt-36 sm:pt-28">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow mb-5 block text-[#c5f467]">Experience</span>
              <h2 className="text-5xl font-medium tracking-[-0.075em] sm:text-7xl">
                Building things
                <br className="sm:hidden" /> that run<span className="text-[#c5f467]">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/55">
              From production releases and cloud migrations to backend services
              and deployment automation.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {experience.map((job) => (
              <article
                key={job.company}
                className="grid gap-6 py-8 md:grid-cols-[minmax(190px,0.8fr)_2fr] md:gap-12"
              >
                <div>
                  <span className="eyebrow">{job.date}</span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.04em]">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-sm text-white/45">{job.location}</p>
                </div>
                <div>
                  <h4 className="mb-4 text-lg text-[#c5f467]">{job.role}</h4>
                  <ul className="grid gap-2 text-sm leading-6 text-white/65 sm:grid-cols-2">
                    {job.details.map((detail) => (
                      <li key={detail} className="flex gap-3">
                        <span className="text-[#c5f467]" aria-hidden="true">↳</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-12 border-b border-white/10 pb-20 md:grid-cols-[1fr_1.2fr] sm:mt-32 sm:pb-28">
          <div>
            <span className="eyebrow mb-5 block text-[#c5f467]">Education & recognition</span>
            <h2 className="text-4xl font-medium tracking-[-0.07em] sm:text-5xl">
              Curious by nature.
              <br />
              Grounded in practice.
            </h2>
            <div className="mt-8 border-l border-[#c5f467]/60 pl-5">
              <h3 className="font-medium">B.E. Computer Science &amp; Engineering</h3>
              <p className="mt-1 text-sm text-white/60">
                Dayananda Sagar College of Engineering
              </p>
              <p className="mt-1 text-xs text-white/40">2020 — 2024 · Bengaluru, India</p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <span className="eyebrow text-[#c5f467]">August 2022</span>
                <p className="mt-2 text-sm font-medium">Smart India Hackathon finalist</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <span className="eyebrow text-[#c5f467]">June 2023</span>
                <p className="mt-2 text-sm font-medium">Namma Yatri Hackathon · Track winner</p>
              </div>
            </div>
          </div>

          <div id="skills" className="scroll-mt-24">
            <span className="eyebrow mb-5 block text-[#c5f467]">Tools of the trade</span>
            <h2 className="mb-8 text-4xl font-medium tracking-[-0.07em] sm:text-5xl">
              Practical depth, broad curiosity.
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="mb-3 text-sm font-medium text-white/80">{group.label}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-white/55"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-24 flex flex-col justify-between gap-10 pt-12 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow mb-4 block">Open to meaningful problems</span>
            <a
              href="mailto:harsh1717gupta@gmail.com"
              className="text-3xl font-medium tracking-[-0.07em] transition hover:text-[#c5f467] sm:text-5xl"
            >
              Let&apos;s build something reliable <span className="text-[#c5f467]">↗</span>
            </a>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/55">
              <a className="transition hover:text-[#c5f467]" href="mailto:harsh1717gupta@gmail.com">
                harsh1717gupta@gmail.com
              </a>
              <a className="transition hover:text-[#c5f467]" href="tel:+917254893116">
                +91 72548 93116
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.12em] text-white/65">
            <a
              className="transition hover:text-[#c5f467]"
              href="https://github.com/HARSH-17177"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="transition hover:text-[#c5f467]"
              href="https://www.linkedin.com/in/harsh-gupta-589916216/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </footer>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-[0.65rem] uppercase tracking-[0.14em] text-white/35 sm:flex-row">
          <span>© {new Date().getFullYear()} Harsh Gupta · Bengaluru, India</span>
          <span>DevOps · Cloud · Agentic systems</span>
        </div>
      </div>
    </section>
  );
}
