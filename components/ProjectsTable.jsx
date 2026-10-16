"use client";

import { useEffect, useState } from "react";
import { projects } from "@/lib/projects";
import {
  SiNextdotjs, SiReact, SiTailwindcss, SiAppwrite, SiClerk,
  SiRadixui, SiFramer, SiVite, SiGsap, SiThreedotjs, SiSentry,
  SiReactrouter, SiRailway, SiVercel, SiShadcnui, SiMongodb,
  SiTypescript,
} from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import { FiGrid, FiList, FiX } from "react-icons/fi";
import { VscTerminal } from "react-icons/vsc";
import TiltedCard from "@/components/ui/TiltedCard";

const techIconMap = {
  "next.js":           { icon: <SiNextdotjs />,     color: "#ffffff" },
  "react":             { icon: <SiReact />,          color: "#61DAFB" },
  "tailwind css":      { icon: <SiTailwindcss />,    color: "#06B6D4" },
  "appwrite":          { icon: <SiAppwrite />,       color: "#FD366E" },
  "clerk":             { icon: <SiClerk />,          color: "#6C47FF" },
  "radix ui":          { icon: <SiRadixui />,        color: "#ffffff" },
  "shadcn/ui":         { icon: <SiShadcnui />,       color: "#ffffff" },
  "framer motion":     { icon: <SiFramer />,         color: "#ffffff" },
  "vite":              { icon: <SiVite />,           color: "#646CFF" },
  "gsap":              { icon: <SiGsap />,           color: "#88CE02" },
  "three.js":          { icon: <SiThreedotjs />,     color: "#ffffff" },
  "sentry":            { icon: <SiSentry />,         color: "#362D59" },
  "react router":      { icon: <SiReactrouter />,    color: "#CA4245" },
  "railway":           { icon: <SiRailway />,        color: "#ffffff" },
  "vercel":            { icon: <SiVercel />,         color: "#ffffff" },
  "mongodb":           { icon: <SiMongodb />,         color: "#47A248" },
  "typescript":        { icon: <SiTypescript />,      color: "#3178C6" },
  "html":              { icon: <FaHtml5 />,          color: "#E34F26" },
  "css":               { icon: <FaCss3Alt />,        color: "#1572B6" },
  "js":                { icon: <FaJs />,             color: "#F7DF1E" },
  "lenis":             { icon: <VscTerminal />,      color: "#ffffff" },
  "locomotive scroll": { icon: <VscTerminal />,      color: "#ffffff" },
  "turbopack":         { icon: <VscTerminal />,      color: "#ffffff" },
  "pwa":               { icon: <VscTerminal />,      color: "#ffffff" },
};

const techAliases = {
  tailwind: "tailwind css",
  mongo: "mongodb",
};

function TechBadge({ name }) {
  const normalizedName = name.trim().toLowerCase();
  const entry = techIconMap[techAliases[normalizedName] ?? normalizedName];

  return (
    <span className="group relative inline-flex items-center gap-1.5 cursor-default">
      {entry && (
        <span
          className="text-base sm:hidden"
          style={{ color: entry.color }}
          aria-hidden="true"
        >
          {entry.icon}
        </span>
      )}
      <span className="transition-all duration-300 group-hover:scale-90 group-hover:opacity-0">
        {name}
      </span>
      {entry && (
        <span
          className="absolute inset-0 hidden items-center justify-center text-lg opacity-0 scale-110 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 sm:flex"
          style={{ color: entry.color }}
          aria-hidden="true"
        >
          {entry.icon}
        </span>
      )}
    </span>
  );
}

export default function ProjectsTable() {
  const [showCodeToast, setShowCodeToast] = useState(false);
  const [toastVersion, setToastVersion] = useState(0);
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    if (!showCodeToast) return;

    const timeout = setTimeout(() => setShowCodeToast(false), 4000);
    return () => clearTimeout(timeout);
  }, [showCodeToast, toastVersion]);

  return (
    <section id="projects" className="py-24 bg-black px-6">
      {showCodeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex max-w-[calc(100vw-3rem)] items-center gap-4 rounded-xl border border-white/10 bg-zinc-900 px-5 py-4 text-sm text-white shadow-xl"
        >
          <a href="#contact" className="font-medium hover:text-green-400">
            Contact Abhisek for code
          </a>
          <button
            type="button"
            onClick={() => setShowCodeToast(false)}
            aria-label="Dismiss notification"
            className="text-gray-400 transition hover:text-white"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-white text-4xl font-bold">Projects</h2>
          <div
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-1"
            role="group"
            aria-label="Project view"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
                viewMode === "grid"
                  ? "bg-white text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <FiGrid aria-hidden="true" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
                viewMode === "list"
                  ? "bg-white text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <FiList aria-hidden="true" />
              List
            </button>
          </div>
        </div>

        <div
          className={`grid gap-4 ${
            viewMode === "grid"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {projects.map((project) => (
            <TiltedCard key={project.name} className="h-full">
              <article
                className={`flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 hover:bg-white/[0.06] ${
                  viewMode === "list" ? "sm:flex-row sm:items-center sm:gap-8" : ""
                }`}
              >
                <h3
                  className={`text-lg font-semibold text-white ${
                    viewMode === "list" ? "sm:w-48 sm:shrink-0" : ""
                  }`}
                >
                  {project.name}
                </h3>
                <div className={`mt-4 flex-1 ${
                  viewMode === "list" ? "sm:mt-0" : ""
                }`}>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-gray-400">
                    {project.tech.split(", ").map((tech) => (
                      <TechBadge key={tech} name={tech} />
                    ))}
                  </div>
                </div>
                <div className={`mt-5 flex items-center gap-5 border-t border-white/10 pt-4 text-sm ${
                  viewMode === "list" ? "sm:mt-0 sm:shrink-0 sm:border-0 sm:pt-0" : ""
                }`}>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    Live
                  </a>
                  <button
                    onClick={() => {
                      setShowCodeToast(true);
                      setToastVersion((version) => version + 1);
                    }}
                    className="cursor-pointer text-green-400/50 hover:text-green-400"
                  >
                    Code
                  </button>
                </div>
              </article>
            </TiltedCard>
          ))}
        </div>
      </div>
    </section>
  );
}