"use client";

import projects from "@/app/data/projects.json";
import Image from "next/image";
import { useProject } from "@/app/context/ProjectContext";
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const ProjectCard = ({ selectedFilter }) => {
  const { selectProject } = useProject();

  const filterProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((project) => project.keywords.includes(selectedFilter));

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2 xl:auto-rows-[420px] xl:grid-cols-6">
      <AnimatePresence>
        {filterProjects.map((project, index) => (
          <Card
            key={project.title}
            project={project}
            index={index}
            onSelect={() => selectProject(project)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

const Card = ({ project, index, onSelect }: any) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // First 5 projects keep Erick's sketch layout.
  // After that, use different bento patterns so it does not feel copy-pasted.
  const firstFiveLayout = [
    "md:col-span-2 xl:col-span-4 xl:row-span-2",
    "xl:col-span-2",
    "xl:col-span-2",
    "xl:col-span-3",
    "xl:col-span-3",
  ];

  // After project 05, this sequence changes the rhythm.
  // Each row still adds up to 6 columns, so the grid packs cleanly.
  const laterLayoutSequence = [
    "xl:col-span-3",
    "xl:col-span-3",
    "xl:col-span-2",
    "xl:col-span-4",
    "xl:col-span-2",
    "xl:col-span-2",
    "xl:col-span-2",
    "xl:col-span-4",
    "xl:col-span-2",
    "xl:col-span-3",
    "xl:col-span-3",
    "xl:col-span-6",
    "xl:col-span-2",
    "xl:col-span-2",
    "xl:col-span-2",
    "xl:col-span-3",
    "xl:col-span-3",
  ];

  function getLayoutClassName() {
    if (index < 5) return firstFiveLayout[index];
    const laterIndex = index - 5;
    return laterLayoutSequence[laterIndex % laterLayoutSequence.length];
  }

  const layoutClassName = getLayoutClassName();
  const isMainProject = index === 0;
  const isWideProject = layoutClassName.includes("xl:col-span-6");

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-lg backdrop-blur-sm transition-colors duration-300 hover:border-slate-700 ${layoutClassName}`}
    >
      {/* Mouse-tracking spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(148, 163, 184, 0.08), transparent 40%)`,
        }}
      />

      {/* Image */}
      <div
        className={`relative shrink-0 overflow-hidden ${
          isMainProject
            ? "h-80 xl:h-[400px]"
            : isWideProject
              ? "h-52 xl:h-[170px]"
              : "h-44 xl:h-[150px]"
        }`}
      >
        <Image
          src={project.image}
          fill
          sizes="(min-width: 1280px) 66vw, (min-width: 768px) 50vw, 100vw"
          alt={project.title}
          className="object-cover object-top grayscale-[20%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />

        <span className="absolute left-5 top-5 font-mono text-xs tracking-widest text-slate-300/70">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Content */}
      <div className="flex min-h-0 flex-1 flex-col p-5">
        <h2
          className={`font-semibold tracking-tight text-white ${
            isMainProject ? "text-3xl" : isWideProject ? "text-2xl" : "text-xl"
          }`}
        >
          {project.title}
        </h2>

        <div className="mt-2 h-px w-8 bg-slate-700 transition-all duration-300 group-hover:w-12 group-hover:bg-slate-400" />

        <p
          className={`mt-4 overflow-hidden leading-relaxed text-slate-400 ${
            isMainProject ? "text-base" : "line-clamp-3 text-[15px]"
          }`}
        >
          {project.description}
        </p>

        <div className="flex-1" />

        <button
          onClick={onSelect}
          className="mt-4 flex w-fit shrink-0 cursor-pointer items-center gap-2 border-b border-transparent pb-1 text-sm font-medium text-slate-200 transition hover:border-slate-200"
        >
          View Case Study
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
