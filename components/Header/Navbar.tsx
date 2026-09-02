"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import BurgerIcon from "./BurgerIcon";

const Navigation = [
  {
    name: "About",
    link: "/about",
  },
  {
    name: "Projects",
    link: "/projects",
  },
  {
    name: "Contact",
    link: "/contact",
  },
] as const;

type NavigationItem = (typeof Navigation)[number];

const NavigationLink = ({
  item,
  className,
  onClick,
}: {
  item: NavigationItem;
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <Link href={item.link} onClick={onClick} className={className}>
      {item.name}
    </Link>
  );
};

const NavigationBar = () => {
  const [isMenu, setIsMenu] = useState(false);

  const toggleMenu = () => {
    setIsMenu((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenu(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-slate-950/90 px-5 py-4 text-zinc-100 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={closeMenu} aria-label="Go to homepage">
          <Image
            src="/images/logo_transparent.png"
            alt="Fred's Logo"
            width={120}
            height={120}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {Navigation.map((item) => (
              <li key={item.name}>
                <NavigationLink
                  item={item}
                  className="text-sm text-zinc-300 transition-colors duration-200 hover:text-white"
                />
              </li>
            ))}
          </ul>

          <span className="h-4 w-px bg-white/10" />

          {/* Availability */}
          <div className="flex items-center gap-2 text-xs text-zinc-400 animate-bounce">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Open for work</span>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <BurgerIcon onClick={toggleMenu} isMenu={isMenu} />
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 right-0 top-full border-b border-white/[0.08] bg-slate-950/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          isMenu
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-8">
          {Navigation.map((item) => (
            <li key={item.name}>
              <NavigationLink
                item={item}
                onClick={closeMenu}
                className="text-base text-zinc-300 transition-colors duration-200 hover:text-white"
              />
            </li>
          ))}

          <li className="mt-2 flex items-center gap-2 text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Open for work</span>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavigationBar;
