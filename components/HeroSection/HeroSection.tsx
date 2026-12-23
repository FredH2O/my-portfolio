import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

// Each object becomes one stat bar in the character sheet.
const stats = [
  { name: "React", note: "Learning fast", width: "w-[72%]" },
  { name: "WordPress", note: "Live site experience", width: "w-[78%]" },
  { name: "Problem solving", note: "10 years in logistics", width: "w-[90%]" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Soft blue glow in the top-right corner */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left side: introduction */}
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
            Player 1 · Fred Huertas
          </p>

          <h1 className="mt-5 text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Junior frontend developer,{" "}
            <span className="text-sky-400">ready for the next quest.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            I build responsive websites with React, JavaScript and WordPress
            from Dublin.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-3 font-extrabold text-slate-950 shadow-[5px_5px_0_#075985] transition hover:-translate-y-0.5"
            >
              View projects
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/about"
              className="rounded-lg border-2 border-white/25 px-5 py-3 font-bold transition hover:border-sky-400 hover:text-sky-300"
            >
              About me
            </Link>
          </div>
        </div>

        {/* Right side: character sheet */}
        <div className="rounded-xl border-2 border-sky-400/50 bg-slate-900/80 p-6 shadow-[10px_10px_0_rgba(2,132,199,0.45)]">
          <Image
            src="/icons/avatar.png"
            alt="Frederico Huertas avatar"
            width={150}
            height={150}
            priority
            className="h-28 w-28 rounded-xl bg-sky-400/10 object-contain p-2"
          />

          <h2 className="mt-5 text-2xl font-extrabold">Fred</h2>
          <p className="mt-1 text-slate-400">
            Level: Junior frontend developer
          </p>

          <div className="mt-7 space-y-5">
            {stats.map((stat) => (
              <div key={stat.name}>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-bold">{stat.name}</span>
                  <span className="text-slate-400">{stat.note}</span>
                </div>

                {/* Outer bar */}
                <div className="mt-2 h-2.5 overflow-hidden rounded bg-slate-800">
                  {/* Filled part of the bar */}
                  <div className={`h-full rounded bg-sky-400 ${stat.width}`} />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-7 border-t border-white/10 pt-5 text-slate-300">
            Current quest:{" "}
            <span className="font-bold text-white">
              join my first dev team.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
