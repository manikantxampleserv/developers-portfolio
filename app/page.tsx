"use client";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Server,
  ShoppingCart,
  Terminal,
  Menu,
  X,
  Users
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { intervalToDuration, type Duration } from "date-fns";

function ExperienceCounter({ compact = false }: { compact?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const startDate = new Date("2022-11-14T00:00:00");
  const [duration, setDuration] = useState<Duration>({});

  useEffect(() => {
    setMounted(true);
    const update = () => {
      setDuration(intervalToDuration({ start: startDate, end: new Date() }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4 text-primary" />
        <div className="flex items-baseline gap-1">
          <span className="text-foreground font-semibold tabular-nums">
            {duration.years}y {duration.months}m {duration.days}d
          </span>
          <span className="text-[10px] text-muted-foreground/60 tabular-nums uppercase tracking-wider">
            Live Exp
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="text-base sm:text-lg font-medium tracking-tight text-foreground/90">
      <span className="text-white font-bold tabular-nums">{duration.years}</span>y{" "}
      <span className="text-white font-bold tabular-nums">{duration.months}</span>m{" "}
      <span className="text-white font-bold tabular-nums">{duration.days}</span>d{" "}
      <span className="text-white font-bold tabular-nums">{duration.hours}</span>h{" "}
      <span className="text-white font-bold tabular-nums">{duration.minutes}</span>m{" "}
      <span className="text-white font-bold tabular-nums">{duration.seconds}</span>s
    </div>
  );
}


const openSourcePackages = [
  {
    name: "react-mkx-toolkit",
    version: "2.0.0",
    description:
      "A comprehensive collection of production-ready React custom hooks designed to simplify common tasks.",
    downloads: "5K+",
    website: "https://react-mkx-toolkit.vercel.app/",
    npm: "https://www.npmjs.com/package/react-mkx-toolkit",
    github: "https://github.com/manikantsharma/react-mkx-toolkit",
  },
  {
    name: "react-mkx-storage",
    version: "1.1.9",
    description:
      "Custom React hooks for managing state in local storage, session storage and cookie storage.",
    downloads: "2K+",
    website: "https://react-mkx-storage.vercel.app/",
    npm: "https://www.npmjs.com/package/react-mkx-storage",
    github: "https://github.com/manikantsharma/react-mkx-storage",
  },
  {
    name: "react-mkx-components",
    version: "1.1.0",
    description:
      "React custom components to encapsulate and share logic among components within React Projects.",
    downloads: "1K+",
    website: "https://react-mkx-components.vercel.app/",
    npm: "https://www.npmjs.com/package/react-mkx-components",
    github: "https://github.com/manikantsharma/react-mkx-components",
  },
  {
    name: "react-mkx-table",
    version: "1.0.0",
    description:
      "A powerful, customizable table component for React with sorting, filtering, and pagination.",
    downloads: "500+",
    website: "https://react-mkx-table.vercel.app/",
    npm: "https://www.npmjs.com/package/react-mkx-table",
    github: "https://github.com/manikantsharma/react-mkx-table",
  },
];

const industryProjects = [
  {
    title: "Enterprise CRM Platform",
    company: "AmpleServ Technologies",
    description:
      "Built a scalable CRM system serving 10,000+ daily active users with real-time data synchronization, advanced reporting, and multi-tenant architecture.",
    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "GraphQL",
    ],
    icon: Users,
    metrics: ["10K+ DAU", "99.9% Uptime", "40% faster load times"],
  },
  {
    title: "E-Commerce Platform",
    company: "Singsys Software Services",
    description:
      "Developed a full-featured e-commerce solution with inventory management, payment gateway integration, and real-time order tracking.",
    tech: ["Next.js", "Redux", "Stripe", "MongoDB", "AWS S3"],
    icon: ShoppingCart,
    metrics: ["$1M+ processed", "500K+ orders", "3s avg load time"],
  },
  {
    title: "Real-Time Analytics Dashboard",
    company: "Aara Technologies",
    description:
      "Created an analytics platform with live data visualization, custom report generation, and automated alerting system.",
    tech: ["React.js", "D3.js", "WebSocket", "Express", "MongoDB"],
    icon: BarChart3,
    metrics: ["1M+ data points/day", "Real-time updates", "Custom dashboards"],
  },
  {
    title: "Healthcare Management System",
    company: "Aara Technologies",
    description:
      "Built a comprehensive HMS with patient records, appointment scheduling, billing integration, and HIPAA-compliant data handling.",
    tech: ["React.js", "Node.js", "PostgreSQL", "Docker", "AWS"],
    icon: FileText,
    metrics: ["50+ clinics", "100K+ patients", "HIPAA compliant"],
  },
];

const personalProjects = [
  {
    title: "DevConnect",
    description:
      "A social platform for developers to share projects, collaborate on open source, and find mentorship opportunities.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS", "NextAuth"],
    github: "https://github.com/manikantsharma/devconnect",
    demo: "https://devconnect-demo.vercel.app",
    icon: MessageSquare,
  },
  {
    title: "CodeSnippet Manager",
    description:
      "A VS Code extension and web app to organize, search, and share code snippets across teams with syntax highlighting.",
    tech: ["TypeScript", "React", "Electron", "SQLite"],
    github: "https://github.com/manikantsharma/code-snippet-manager",
    icon: Code2,
  },
  {
    title: "API Gateway Dashboard",
    description:
      "A monitoring dashboard for microservices with request tracing, error logging, and performance metrics visualization.",
    tech: ["React.js", "Go", "Prometheus", "Grafana", "Docker"],
    github: "https://github.com/manikantsharma/api-gateway-dashboard",
    icon: Cpu,
  },
];

const experience = [
  {
    company: "AmpleServ Technologies",
    role: "Senior Software Engineer",
    period: "Jan 2025 - Present",
    location: "Noida, India",
    description:
      "Leading frontend architecture and development of scalable enterprise applications. Mentoring junior developers and establishing coding standards across teams.",
    achievements: [
      "Architected component library reducing development time by 40%",
      "Led migration from JavaScript to TypeScript across 15+ repositories",
      "Established CI/CD pipelines reducing deployment time by 60%",
      "Mentored 5 junior developers in React best practices",
    ],
    tech: ["React.js", "TypeScript", "Next.js", "Node.js", "GraphQL", "AWS"],
  },
  {
    company: "Singsys Software Services",
    role: "Software Engineer",
    period: "Jan 2024 - Dec 2024",
    location: "Noida, India",
    description:
      "Built robust CRM systems and implemented secure authentication solutions. Developed reusable component libraries adopted across multiple teams.",
    achievements: [
      "Built CRM platform serving 10,000+ daily active users",
      "Implemented OAuth2/JWT authentication reducing security incidents by 60%",
      "Created hook library adopted by 5 development teams",
      "Reduced API response times by 45% through optimization",
    ],
    tech: ["React.js", "Redux", "REST APIs", "MongoDB", "AWS", "Docker"],
  },
  {
    company: "Aara Technologies",
    role: "Software Engineer",
    period: "Aug 2022 - Dec 2023",
    location: "Noida, India",
    description:
      "Developed enterprise applications using MERN stack. Created RESTful APIs and integrated third-party services for various client projects.",
    achievements: [
      "Developed 15+ production-ready applications",
      "Integrated payment gateways processing $1M+ transactions",
      "Reduced API response times by 50% through caching strategies",
      "Built reusable UI component library with 30+ components",
    ],
    tech: ["Node.js", "Express", "React.js", "PostgreSQL", "Redis", "Stripe"],
  },
];

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-2 mb-4">
        <span className="h-2 w-2 bg-primary" />
        <span className="text-sm text-primary uppercase tracking-wider font-medium">
          {badge}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
        {title}
      </h2>
      {subtitle && <p className="text-muted-foreground max-w-2xl">{subtitle}</p>}
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Background Grid */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(33, 37, 41, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(33, 37, 41, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 80% 50% at 50% 0%, black 70%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 50% at 50% 0%, black 70%, transparent 100%)",
          }}
        />
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? "bg-black/80 backdrop-blur-xl border-b border-border shadow-lg" : ""}`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-foreground">
            <Terminal className="h-5 w-5 text-primary" />
            <span className="font-semibold">MKX</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-wider">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">Experience</a>
            <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">Projects</a>
            <a href="#opensource" className="text-muted-foreground hover:text-foreground transition-colors">Open Source</a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-border bg-black/90 backdrop-blur-xl px-6 py-8"
          >
            <div className="flex flex-col gap-6 text-sm uppercase tracking-wider">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">About</a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">Experience</a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">Projects</a>
              <a href="#opensource" onClick={() => setMobileMenuOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">Open Source</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-border bg-[#09090b] mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full bg-green-400 opacity-75 animate-ping rounded-full" />
              <span className="relative inline-flex h-2 w-2 bg-green-400 rounded-full" />
            </span>
            <span className="text-xs text-muted-foreground/80 uppercase tracking-wider">
              Available for opportunities
            </span>
          </motion.div>

          {/* Name & Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight mb-6"
          >
            <span className="text-white">Mani Kant </span>
            <span className="text-secondary-foreground">
              Sharma
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-xl sm:text-2xl text-muted-foreground/80 mb-4"
          >
            Senior Software Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Building scalable web applications and open-source tools.{" "}
            <span className="text-muted-foreground/80">3+ years</span> of experience
            crafting production-ready software with{" "}
            <span className="text-primary">React</span>,{" "}
            <span className="text-primary">TypeScript</span>, and{" "}
            <span className="text-primary">Node.js</span>.
          </motion.p>



          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <a
              href="https://github.com/manikants98"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border bg-[#09090b] text-muted-foreground hover:text-foreground hover:border-border/50 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/manikants98"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border bg-[#09090b] text-muted-foreground hover:text-foreground hover:border-border/50 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://www.npmjs.com/~manikantsharma"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border bg-[#09090b] text-muted-foreground hover:text-foreground hover:border-border/50 transition-colors"
              aria-label="NPM"
            >
              <Package className="h-5 w-5" />
            </a>
            <a
              href="mailto:manikants157@gmail.com"
              className="p-3 border border-border bg-[#09090b] text-muted-foreground hover:text-foreground hover:border-border/50 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm"
          >
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              <span className="text-foreground font-semibold">9</span>
              <span className="text-muted-foreground">NPM Packages</span>
            </div>
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 text-primary" />
              <span className="text-foreground font-semibold">10K+</span>
              <span className="text-muted-foreground">Downloads</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" />
              <span className="text-foreground font-semibold">15+</span>
              <span className="text-muted-foreground">Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <ExperienceCounter compact />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <SectionHeader
              badge="About"
              title="Who I Am"
              subtitle="A passionate developer focused on creating impactful solutions"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="space-y-6 text-muted-foreground/80 leading-relaxed">
              <p>
                I&apos;m a Senior Software Engineer based in{" "}
                <span className="text-foreground">Noida, India</span>,
                specializing in building exceptional digital experiences. With
                over 3 years of professional experience, I focus on creating
                scalable, performant, and user-friendly applications.
              </p>
              <p>
                My expertise spans the entire development lifecycle, from
                architecting robust backend systems to crafting pixel-perfect
                user interfaces. I&apos;m passionate about{" "}
                <span className="text-primary">
                  open-source development
                </span>{" "}
                and have published multiple npm packages that are used by
                developers worldwide.
              </p>
              <p>
                When I&apos;m not coding, I contribute to the developer
                community through technical writing, mentoring junior
                developers, and speaking at local meetups about modern web
                technologies.
              </p>
              <div className="pt-6 flex items-center gap-6 opacity-80">
                <div className="h-px grow bg-linear-to-r from-transparent via-border to-transparent" />
                <ExperienceCounter />
                <div className="h-px grow bg-linear-to-l from-transparent via-border to-transparent" />
              </div>
            </div>
          </AnimatedSection>

        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <SectionHeader
              badge="Experience"
              title="Work History"
              subtitle="Building enterprise-grade applications across various industries"
            />
          </AnimatedSection>

          <div className="space-y-6">
            {experience.map((exp, index) => (
              <AnimatedSection key={exp.company} delay={index * 0.1}>
                <div className="p-6 sm:p-8 border border-border bg-[#09090b] hover:border-border/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className="h-5 w-5 text-primary" />
                        <h3 className="text-xl font-semibold text-foreground">
                          {exp.role}
                        </h3>
                      </div>
                      <p className="text-muted-foreground/80">{exp.company}</p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground/80 mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-muted-foreground/80"
                        >
                          <span className="h-1.5 w-1.5 bg-primary mt-2 shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs border border-border bg-secondary text-muted-foreground/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Projects Section */}
      <section id="projects" className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <SectionHeader
              badge="Projects"
              title="Industry Work"
              subtitle="Production applications built for enterprise clients"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {industryProjects.map((project, index) => (
              <AnimatedSection key={project.title} delay={index * 0.1}>
                <div className="p-6 border border-border bg-[#09090b] hover:border-border/50 transition-colors h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 border border-border bg-background">
                      <project.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {project.company}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="px-2 py-1 text-xs bg-primary/10 text-primary border border-[#22d3ee]/20"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 text-xs border border-border bg-secondary text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Personal Projects */}
          <AnimatedSection>
            <div className="flex items-center gap-2 mb-8">
              <span className="h-2 w-2 bg-primary" />
              <span className="text-sm text-primary uppercase tracking-wider font-medium">
                Personal Projects
              </span>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalProjects.map((project, index) => (
              <AnimatedSection key={project.title} delay={index * 0.1}>
                <div className="group p-6 border border-border bg-[#09090b] hover:border-border/50 transition-colors h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 border border-border bg-background">
                      <project.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                          aria-label="View on GitHub"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                          aria-label="View Demo"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 text-xs border border-border bg-secondary text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source Section */}
      <section id="opensource" className="py-12 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <SectionHeader
              badge="Open Source"
              title="NPM Packages"
              subtitle="Production-ready React packages used by developers worldwide"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {openSourcePackages.map((pkg, index) => (
              <AnimatedSection key={pkg.name} delay={index * 0.1}>
                <div className="group p-6 border border-border bg-[#09090b]hover:border-border/50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 border border-border bg-background">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-mono font-semibold text-foreground group-hover:text-primary transition-colors">
                          {pkg.name}
                        </h3>
                        <span className="text-xs text-muted-foreground">
                          v{pkg.version}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Download className="h-3.5 w-3.5" />
                      <span>{pkg.downloads}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  <div className="flex items-center gap-3">
                    <a
                      href={pkg.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm border border-border bg-secondary text-foreground hover:border-border/50 transition-colors "
                    >
                      <Globe className="h-4 w-4" />
                      Website
                    </a>
                    <a
                      href={pkg.npm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View on NPM"
                    >
                      <Package className="h-4 w-4" />
                    </a>
                    <a
                      href={pkg.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* View All Packages */}
          <AnimatedSection delay={0.4} className="text-center mt-12">
            <a
              href="https://www.npmjs.com/~manikantsharma"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-secondary text-foreground hover:border-border/50 transition-colors "
            >
              View all 9 packages on NPM
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="h-2 w-2 bg-primary" />
              <span className="text-sm text-primary uppercase tracking-wider font-medium">
                Contact
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Let&apos;s Work Together
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              I&apos;m always interested in hearing about new projects,
              opportunities, and collaborations. Feel free to reach out if
              you&apos;d like to connect.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:manikants157@email.com"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-foreground text-background font-medium hover:bg-[#d4d4d8] transition-colors "
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </a>
              <a
                href="https://linkedin.com/in/manikants98"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-secondary text-foreground font-medium hover:border-border/50 transition-colors "
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-black">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">
                  Mani Kant Sharma
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Senior Software Engineer building scalable web applications and
                open-source tools.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    Experience
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#opensource"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    Open Source
                  </a>
                </li>
              </ul>
            </div>

            {/* Packages */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
                Packages
              </h4>
              <ul className="space-y-2">
                {openSourcePackages.map((pkg) => (
                  <li key={pkg.name}>
                    <a
                      href={pkg.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                    >
                      {pkg.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
                Connect
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/manikants98"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/manikants98"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.npmjs.com/~manikantsharma"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    NPM
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:manikants157@email.com"
                    className="text-sm text-muted-foreground/80 hover:text-foreground transition-colors"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Mani Kant Sharma. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Designed & Developed with precision by{" "}
              <span className="text-foreground font-medium">Mani Kant Sharma</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
