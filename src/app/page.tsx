"use client";

import React, { useState } from "react";
import {
  Mail,
  ExternalLink,
  Code2,
  Cpu,
  Server,
  GraduationCap,
  Briefcase,
  Send,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

interface Project {
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

const projects: Project[] = [
  {
    title: "SafeDrive — Smart Vehicle Accident & Voice Co-Pilot System",
    category: "IoT & AI",
    shortDescription:
      "End-to-end IoT vehicle accident detection, voice co-pilot, and automated emergency hospital routing system.",
    fullDescription:
      "An integrated hardware-software safety platform using ESP32/ESP8266 sensors to detect collisions in real time, paired with a React Native mobile co-pilot, an NLP voice classifier, and an XGBoost-powered hospital routing engine with a live Socket.IO hospital command dashboard.",
    features: [
      "Real-time crash telemetry using MPU6050, GPS, flame, smoke, and MAX30102 sensors",
      "Cross-platform React Native (Expo) driver companion app with voice assistant",
      "XGBoost machine learning model for optimal emergency hospital routing",
      "Live Socket.IO & Firebase Realtime Database hospital alert dashboard",
    ],
    tech: [
      "ESP32",
      "React Native",
      "Node.js",
      "MongoDB",
      "Firebase",
      "Python",
      "XGBoost",
      "Socket.IO",
    ],
    githubUrl: "https://github.com/DulanKavindu",
  },
  {
    title: "Full-Stack E-Commerce Platform",
    category: "Full-Stack",
    shortDescription:
      "Scalable modern e-commerce web application with product catalog management, cart workflows, and role-based access.",
    fullDescription:
      "A complete full-stack commerce solution engineered with Next.js, Node.js, and PostgreSQL via Prisma ORM, featuring secure authentication, admin inventory controls, and streamlined checkout flows.",
    features: [
      "Role-based access control (Admin & Customer dashboards)",
      "Dynamic product filtering, cart management, and order tracking",
      "Type-safe database schema and migrations powered by Prisma & PostgreSQL",
      "Integrated payment workflow and responsive Tailwind UI",
    ],
    tech: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    githubUrl: "https://github.com/DulanKavindu",
  },
  {
    title: "Real-Time Face Recognition Attendance System",
    category: "AI & Python",
    shortDescription:
      "Automated computer vision office attendance tracker with real-time facial identification and exportable reports.",
    fullDescription:
      "A Python computer vision application utilizing OpenCV's LBPHFaceRecognizer to identify personnel via live camera feed and log timestamped attendance records with exportable reporting.",
    features: [
      "Live facial detection and recognition using OpenCV LBPH algorithm",
      "Automated JSON-backed attendance logging with duplicate prevention",
      "Exportable attendance summaries for administrative review",
    ],
    tech: ["Python", "OpenCV", "NumPy", "Pandas"],
    githubUrl: "https://github.com/DulanKavindu",
  },
  {
    title: "BAKEMASTER — Bakery POS Web Application",
    category: "Full-Stack",
    shortDescription:
      "Point-of-Sale web application built for bakery operations with instant balance calculation and PDF sales reports.",
    fullDescription:
      "A fast, user-friendly Point-of-Sale system tailored for retail bakery billing, featuring real-time order totals, customer change calculation, and automated PDF receipt/sales report generation.",
    features: [
      "Rapid item selection and automated customer balance calculator",
      "One-click downloadable PDF sales reporting",
      "Clean, responsive cashier interface optimized for daily operations",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/DulanKavindu",
  },
];

const skills = {
  fullstack: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript (ES6+)",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Prisma",
    "Laravel",
    "Tailwind CSS",
    "React Native (Expo)",
  ],
  ai_iot: [
    "Python",
    "FastAPI",
    "Flask",
    "OpenCV",
    "XGBoost",
    "scikit-learn",
    "ESP32 / ESP8266",
    "Arduino C++",
    "Firebase Realtime DB",
    "Socket.IO",
  ],
  cloud_tools: [
    "AWS EC2",
    "Vercel",
    "Git & GitHub",
    "Docker",
    "Linux",
    "CCNA Networking",
    "REST APIs",
    "Postman",
  ],
};

export default function PortfolioPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            Dulan<span className="text-zinc-400">.dev</span>
          </a>
          <nav className="hidden gap-6 text-sm font-medium text-zinc-400 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-1.5">
            <a
              href="https://github.com/DulanKavindu"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "text-zinc-400 hover:text-white"
              )}
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/kgdk-gunasekara-708a7a408/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "text-zinc-400 hover:text-white"
              )}
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "ml-1 bg-white text-zinc-950 hover:bg-zinc-200"
              )}
            >
              Hire Me
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section id="about" className="py-20 md:py-28">
          <div className="flex flex-col items-start gap-6">
            <Badge
              variant="outline"
              className="border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-400"
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to Software Engineering Opportunities
            </Badge>

            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              Hi, I&apos;m Dulan Gunasekara.
              <span className="mt-2 block text-zinc-400">
                Full-Stack, AI & IoT Software Engineer.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Final-year BIT (Hons) undergraduate in Network and Mobile Computing at Horizon Campus,
              specializing in building scalable MERN & Next.js web applications, React Native mobile
              apps, Python ML pipelines, and ESP32 IoT systems.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-zinc-950 hover:bg-zinc-200"
                )}
              >
                View Projects
              </a>
              <a
                href="https://github.com/DulanKavindu"
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-zinc-800 bg-zinc-900/50 text-zinc-200 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <GithubIcon className="mr-2 h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/kgdk-gunasekara-708a7a408/"
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-zinc-800 bg-zinc-900/50 text-zinc-200 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <LinkedinIcon className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2 text-sm text-zinc-500">
              <MapPin className="h-4 w-4" />
              <span>Sri Lanka</span>
            </div>
          </div>
        </section>

        <Separator className="bg-zinc-800/80" />

        <section id="skills" className="py-16 md:py-20">
          <div className="mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Technical Stack
            </h2>
            <p className="mt-2 text-zinc-400">
              Technologies and frameworks I use to build end-to-end software and hardware solutions.
            </p>
          </div>

          <Tabs defaultValue="fullstack" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3 border border-zinc-800 bg-zinc-900">
              <TabsTrigger
                value="fullstack"
                className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white"
              >
                <Code2 className="mr-2 hidden h-4 w-4 sm:inline" />
                Full-Stack
              </TabsTrigger>
              <TabsTrigger
                value="ai_iot"
                className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white"
              >
                <Cpu className="mr-2 hidden h-4 w-4 sm:inline" />
                AI & IoT
              </TabsTrigger>
              <TabsTrigger
                value="cloud"
                className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white"
              >
                <Server className="mr-2 hidden h-4 w-4 sm:inline" />
                Cloud & DevOps
              </TabsTrigger>
            </TabsList>

            <TabsContent value="fullstack" className="mt-6">
              <Card className="border-zinc-800 bg-zinc-900/40">
                <CardHeader>
                  <CardTitle className="text-lg text-white">Web & Mobile Development</CardTitle>
                  <CardDescription className="text-zinc-400">
                    Modern frontend, backend APIs, relational/NoSQL databases, and mobile apps.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {skills.fullstack.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-zinc-800 px-3 py-1 text-sm text-zinc-200 hover:bg-zinc-700"
                    >
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ai_iot" className="mt-6">
              <Card className="border-zinc-800 bg-zinc-900/40">
                <CardHeader>
                  <CardTitle className="text-lg text-white">
                    Machine Learning & Embedded Systems
                  </CardTitle>
                  <CardDescription className="text-zinc-400">
                    Computer vision, predictive models, and real-time microcontroller telemetry.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {skills.ai_iot.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-zinc-800 px-3 py-1 text-sm text-zinc-200 hover:bg-zinc-700"
                    >
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="cloud" className="mt-6">
              <Card className="border-zinc-800 bg-zinc-900/40">
                <CardHeader>
                  <CardTitle className="text-lg text-white">Cloud, Networking & Tools</CardTitle>
                  <CardDescription className="text-zinc-400">
                    Deployment pipelines, server administration, and version control.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {skills.cloud_tools.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-zinc-800 px-3 py-1 text-sm text-zinc-200 hover:bg-zinc-700"
                    >
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="bg-zinc-800/80" />

        <section id="projects" className="py-16 md:py-20">
          <div className="mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Featured Projects
            </h2>
            <p className="mt-2 text-zinc-400">
              Selected engineering work spanning full-stack web platforms, AI models, and IoT systems.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Card
                key={project.title}
                className="flex flex-col justify-between border-zinc-800 bg-zinc-900/40 transition hover:border-zinc-700"
              >
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <Badge variant="outline" className="border-zinc-700 text-zinc-300">
                      {project.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-white">{project.title}</CardTitle>
                  <CardDescription className="pt-2 leading-relaxed text-zinc-400">
                    {project.shortDescription}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="bg-zinc-800/80 text-xs text-zinc-300"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between gap-2 pt-2">
                  <Dialog>
                    <DialogTrigger
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 hover:text-white"
                      )}
                    >
                      Architecture & Details
                    </DialogTrigger>
                    <DialogContent className="border-zinc-800 bg-zinc-950 text-zinc-100 sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="text-xl text-white">{project.title}</DialogTitle>
                        <DialogDescription className="pt-2 text-zinc-400">
                          {project.fullDescription}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-2">
                        <div>
                          <h4 className="mb-2 text-sm font-semibold text-zinc-200">Key Highlights</h4>
                          <ul className="list-disc space-y-1.5 pl-5 text-sm text-zinc-400">
                            {project.features.map((feature, idx) => (
                              <li key={idx}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="mb-2 text-sm font-semibold text-zinc-200">Technologies</h4>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t) => (
                              <Badge key={t} className="bg-zinc-800 text-zinc-200">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <div className="flex gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" }),
                        "text-zinc-300 hover:text-white"
                      )}
                    >
                      <GithubIcon className="mr-1.5 h-4 w-4" />
                      Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "sm" }),
                          "text-zinc-300 hover:text-white"
                        )}
                      >
                        <ExternalLink className="mr-1.5 h-4 w-4" />
                        Live
                      </a>
                    )}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="bg-zinc-800/80" />

        <section id="experience" className="py-16 md:py-20">
          <div className="mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Experience & Education
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-zinc-800 bg-zinc-900/40">
              <CardHeader>
                <div className="flex items-center gap-2 text-zinc-400">
                  <Briefcase className="h-5 w-5 text-white" />
                  <span className="text-sm font-medium">Industrial Experience</span>
                </div>
                <CardTitle className="pt-2 text-lg text-white">
                  Software Engineering Intern
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Developers Stack • May 2026 – October 2026 (6 Months)
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-zinc-400">
                Completed a 26-week industrial training placement developing production-grade
                full-stack MERN and Next.js web applications alongside cross-platform React Native
                mobile applications.
              </CardContent>
            </Card>

            <Card className="border-zinc-800 bg-zinc-900/40">
              <CardHeader>
                <div className="flex items-center gap-2 text-zinc-400">
                  <GraduationCap className="h-5 w-5 text-white" />
                  <span className="text-sm font-medium">Education</span>
                </div>
                <CardTitle className="pt-2 text-lg text-white">
                  BIT (Hons) in Network & Mobile Computing
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Horizon Campus, Malabe • 4th Year Undergraduate
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-zinc-400">
                Focused on software engineering, mobile application development, cloud computing
                (AWS), CCNA networking, and applied machine learning systems.
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="bg-zinc-800/80" />

        <section id="contact" className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Get in Touch
              </h2>
              <p className="mt-3 leading-relaxed text-zinc-400">
                Looking for a Software Engineer, Full-Stack Developer, or have a project in mind?
                Feel free to reach out via the form or connect directly on GitHub and LinkedIn.
              </p>

              <div className="mt-6 space-y-3.5 text-sm text-zinc-300">
                <a
                  href="https://github.com/DulanKavindu"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <GithubIcon className="h-5 w-5 text-zinc-400" />
                  <span>github.com/DulanKavindu</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/kgdk-gunasekara-708a7a408/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <LinkedinIcon className="h-5 w-5 text-zinc-400" />
                  <span>linkedin.com/in/kgdk-gunasekara-708a7a408</span>
                </a>
                <a
                  href="mailto:gunasekarakgdk@gmail.com"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <Mail className="h-5 w-5 text-zinc-400" />
                  <span>gunasekarakgdk@gmail.com</span>
                </a>
              </div>
            </div>

            <Card className="border-zinc-800 bg-zinc-900/40">
              <CardHeader>
                <CardTitle className="text-lg text-white">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <Input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="border-zinc-800 bg-zinc-950 text-zinc-100 placeholder:text-zinc-500"
                  />
                  <Input
                    type="email"
                    placeholder="Your Email"
                    required
                    className="border-zinc-800 bg-zinc-950 text-zinc-100 placeholder:text-zinc-500"
                  />
                  <Textarea
                    placeholder="Your Message..."
                    rows={4}
                    required
                    className="border-zinc-800 bg-zinc-950 text-zinc-100 placeholder:text-zinc-500"
                  />
                  <Button
                    type="submit"
                    className="w-full bg-white text-zinc-950 hover:bg-zinc-200"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                  {submitted && (
                    <p className="flex items-center gap-2 text-sm text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Message received! Thank you for reaching out.
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} Dulan Gunasekara. Built with Next.js & shadcn/ui.</p>
      </footer>
    </div>
  );
}