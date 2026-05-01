"use client";

import { useState } from "react";
import { projects } from "@/lib/projects";
import {
  SiNextdotjs, SiReact, SiTailwindcss, SiAppwrite, SiClerk,
  SiRadixui, SiFramer, SiVite, SiGsap, SiThreedotjs, SiSentry,
  SiReactrouter, SiRailway, SiVercel, SiShadcnui,
} from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import { VscTerminal } from "react-icons/vsc";

const techIconMap = {
  "Next.js":           { icon: <SiNextdotjs />,     color: "#ffffff" },
  "React":             { icon: <SiReact />,          color: "#61DAFB" },
  "Tailwind CSS":      { icon: <SiTailwindcss />,    color: "#06B6D4" },
  "Appwrite":          { icon: <SiAppwrite />,       color: "#FD366E" },
  "Clerk":             { icon: <SiClerk />,          color: "#6C47FF" },
  "Radix UI":          { icon: <SiRadixui />,        color: "#ffffff" },
  "shadcn/ui":         { icon: <SiShadcnui />,       color: "#ffffff" },
  "Framer Motion":     { icon: <SiFramer />,         color: "#ffffff" },
  "Vite":              { icon: <SiVite />,           color: "#646CFF" },
  "GSAP":              { icon: <SiGsap />,           color: "#88CE02" },
  "Three.js":          { icon: <SiThreedotjs />,     color: "#ffffff" },
  "Sentry":            { icon: <SiSentry />,         color: "#362D59" },
  "React Router":      { icon: <SiReactrouter />,    color: "#CA4245" },
  "Railway":           { icon: <SiRailway />,        color: "#ffffff" },
  "Vercel":            { icon: <SiVercel />,         color: "#ffffff" },
  "HTML":              { icon: <FaHtml5 />,          color: "#E34F26" },
  "CSS":               { icon: <FaCss3Alt />,        color: "#1572B6" },
  "JS":                { icon: <FaJs />,             color: "#F7DF1E" },
  "Lenis":             { icon: <VscTerminal />,      color: "#ffffff" },
  "Locomotive Scroll": { icon: <VscTerminal />,      color: "#ffffff" },
  "Turbopack":         { icon: <VscTerminal />,      color: "#ffffff" },
  "PWA":               { icon: <VscTerminal />,      color: "#ffffff" },
};

function TechBadge({ name }) {
  const [hovered, setHovered] = useState(false);
  const entry = techIconMap[name];

  return (
    <span
      className="relative inline-flex items-center cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="transition-all duration-300"
        style={{ opacity: hovered ? 0 : 1, transform: hovered ? "scale(0.8)" : "scale(1)" }}
      >
        {name}
      </span>
      {entry && (
        <span
          className="absolute inset-0 flex items-center justify-center text-lg transition-all duration-300"
          style={{
            color: entry.color,
            opacity: hovered ? 1 : 0,
            transform: hovered ? "scale(1)" : "scale(1.2)",
          }}
        >
          {entry.icon}
        </span>
      )}
    </span>
  );
}

function ComingSoonPopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-zinc-900 border border-white/10 rounded-xl px-8 py-6 text-center shadow-xl" onClick={(e) => e.stopPropagation()}>
        <p className="text-white text-lg font-semibold">This feature will be added later.</p>
        <button onClick={onClose} className="mt-4 text-sm text-gray-400 hover:text-white transition">Dismiss</button>
      </div>
    </div>
  );
}

export default function ProjectsTable() {
  const [popup, setPopup] = useState(false);
  return (
    <section id="projects" className="py-24 bg-black px-6">
      {popup && <ComingSoonPopup onClose={() => setPopup(false)} />}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-4xl font-bold mb-12">
          Projects
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/20 text-gray-400">
                <th className="py-4">Project</th>
                <th>Tech Stack</th>
                <th>Live</th>
                <th>GitHub</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((project, index) => (
                <tr
                  key={index}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  <td className="py-4 text-white">{project.name}</td>
                  <td className="text-gray-400 py-4">
                    <div className="flex flex-wrap gap-3">
                      {project.tech.split(", ").map((t) => (
                        <TechBadge key={t} name={t} />
                      ))}
                    </div>
                  </td>
                  <td>
                    <a
                      href={project.live}
                      target="_blank"
                      className="text-blue-400 hover:underline"
                    >
                      Live
                    </a>
                  </td>
                  <td>
                    <button
                      onClick={() => setPopup(true)}
                      className="text-green-400/40 cursor-pointer"
                    >
                      Code
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}