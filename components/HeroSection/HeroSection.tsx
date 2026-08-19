"use client";
import dynamic from "next/dynamic";
import FadeInSection from "../animations/FadeInSection";
import Link from "next/link";
import Image from "next/image";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const Threads = dynamic(() => import("./Threads"), {
  loading: () => <div className="absolute w-full h-full bg-black opacity-25" />,
  ssr: false,
});

const HeroSection = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: 80,
        opacity: 0,
        scale: 0.9,
        filter: "blur(10px)",
        duration: 1.4,
        ease: "power3.out",
      });
    }, headingRef);

    return () => ctx.revert();
  }, []);

  return (
    <FadeInSection>
      <div className="relative">
        <div className="relative flex items-center justify-center h-screen">
          {/* background for hero */}

          <div className="absolute w-full h-full bg-black opacity-25 -z-10">
            <Threads
              amplitude={1}
              distance={0}
              enableMouseInteraction={false}
            />
          </div>

          {/* image here */}

          <div className="flex flex-col items-center justify-center lg:flex-row">
            <div className="flex flex-col items-start justify-center p-5 space-y-3 lg:text-left">
              <div className="flex lg:flex-row flex-col justify-center space-y-3 items-center lg:items-end">
                <Image
                  src={"/icons/avatar.png"}
                  alt="Avatar"
                  width={150}
                  height={150}
                  className="w-32 md:w-36"
                />
                <div className="flex flex-col text-center justify-center items-center px-1 gap-2">
                  <h2
                    ref={headingRef}
                    className="text-3xl font-bold md:text-4xl lg:text-5xl"
                  >
                    Frontend & Web Developer
                    <br className="xl:hidden block" />
                    <span className="italic text-sky-500">
                      {" "}
                      building for the web.
                    </span>
                  </h2>
                  <p className="text-lg text-gray-300">
                    Self-taught developer building fast, responsive sites with
                    React and WordPress.
                  </p>
                </div>
              </div>
              <div className="flex justify-center items-center w-full">
                <Link
                  href={"/contact"}
                  className="px-10 py-3 mt-3 text-xl duration-500 ease-in-out border rounded-md cursor-pointer hover:translate-x-1 hover:pr-15 text-slate-800 hover:text-slate-900 bg-sky-500 hover:bg-sky-400"
                >
                  Let&apos;s Connect
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
};

export default HeroSection;
