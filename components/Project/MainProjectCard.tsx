"use client";

import Image from "next/image";
import { useProject } from "@/app/context/ProjectContext";
import Keywords from "./Keywords";
import { X } from "lucide-react";
import { useEffect } from "react";

export type Project = {
  title: string;
  description: string;
  details: string;
  url: string;
  image: string;
  keywords: string[];
};

const MainProjectCard = () => {
  const { selectedProject, closeProject } = useProject();

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedProject]);

  if (!selectedProject) return null;

  return (
    <div
      onClick={closeProject}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-4 backdrop-blur-md sm:p-6 lg:p-10"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-2xl "
      >
        <button
          onClick={closeProject}
          aria-label="Close project"
          className="absolute right-4 top-4 z-20 cursor-pointer rounded-full bg-black/50 p-2 text-white backdrop-blur transition hover:bg-red-500"
        >
          <X size={24} />
        </button>

        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
          <Image
            src={selectedProject.image}
            alt={selectedProject.title}
            fill
            sizes="(min-width: 1024px) 1152px, 100vw"
            className="object-cover object-top"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-sky-400">
              Case study
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white lg:text-4xl">
              {selectedProject.title}
            </h2>
            <p className="mt-3 leading-relaxed text-slate-400">
              {selectedProject.description}
            </p>
          </div>

          <Keywords selectedProject={selectedProject} />

          <div className="space-y-4 text-sm leading-7 text-slate-300 lg:col-span-2">
            {selectedProject.details
              .split("\n\n")
              .filter(Boolean)
              .map((paragraph: string, index: number) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>

          <a
            href={selectedProject.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-full bg-sky-500 px-7 py-3 font-medium text-white transition hover:bg-sky-400"
          >
            View Live Project →
          </a>
        </div>
      </div>
    </div>
  );
};

export default MainProjectCard;
