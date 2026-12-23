"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code,
  House,
  Mail,
  Menu,
  UserRound,
  X,
} from "lucide-react";

// Each object becomes one link inside the drawer.
const Navigation = [
  { name: "Home", link: "/", icon: House },
  { name: "Projects", link: "/projects", icon: Code },
  { name: "About", link: "/about", icon: UserRound },
  { name: "Contact", link: "/contact", icon: Mail },
];

const NavigationBar = () => {
  // false = drawer closed, true = drawer open
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Burger button stays fixed while the page scrolls */}
      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="fixed left-4 top-4 z-[70] grid h-[52px] w-[52px] place-items-center rounded-2xl bg-zinc-100 text-slate-950 shadow-lg shadow-black/30 transition hover:-translate-y-0.5 sm:left-6 sm:top-6"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Contact button stays visible on medium screens and bigger */}
      <Link
        href="/contact"
        className="fixed right-6 top-6 z-50 hidden rounded-full border border-white/25 bg-slate-950/70 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-sky-400 hover:text-sky-300 md:block"
      >
        Contact me
      </Link>

      {/* Dark background behind the drawer */}
      {isMenuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
          className="fixed inset-0 z-[55] bg-slate-950/60"
        />
      )}

      {/* Drawer: translate-x-0 shows it, -translate-x-full hides it left */}
      <aside
        className={`fixed inset-y-0 left-0 z-[60] flex w-[min(330px,86vw)] flex-col border-r border-white/10 bg-slate-900 px-7 pb-7 pt-6 text-white shadow-2xl shadow-black/40 transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="ml-16 text-3xl font-black tracking-tighter"
        >
          fred<span className="text-sky-400">codes</span>
        </Link>

        <p className="ml-16 mt-1 text-sm text-slate-400">
          Fred Huertas · Dublin
        </p>

        <nav className="mt-10">
          <ul>
            {Navigation.map((item) => {
              // Capital I because Icon is a component, not normal text.
              const Icon = item.icon;

              return (
                <li key={item.name} className="border-b border-white/10">
                  <Link
                    href={item.link}
                    onClick={closeMenu}
                    className="group flex items-center gap-4 py-4 text-3xl font-extrabold tracking-tight transition hover:translate-x-1 hover:text-sky-400"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-400">
                      <Icon size={20} />
                    </span>

                    {item.name}

                    <ArrowUpRight
                      size={20}
                      className="ml-auto text-slate-400 transition group-hover:text-sky-400"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto text-sm leading-6 text-slate-400">
          <p>GitHub · LinkedIn · Instagram</p>
          <p className="mt-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to junior roles in Dublin or remote in Ireland.
          </p>
        </div>
      </aside>
    </>
  );
};

export default NavigationBar;
