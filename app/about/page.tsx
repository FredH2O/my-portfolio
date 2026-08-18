import Skills from "@/components/About/Skills";
import FadeInSection from "@/components/animations/FadeInSection";

const About = () => {
  return (
    <FadeInSection>
      <section className="container mx-auto flex min-h-screen items-center px-6 pt-16 lg:pt-0">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Skills */}
          <Skills className="order-2 lg:order-1" />

          {/* About */}
          <div className="order-1 lg:order-2">
            {/* Header */}
            <div className="mb-8 space-y-3">
              <p className="text-sm uppercase tracking-widest text-sky-500">
                About Me
              </p>

              <h2 className="text-4xl font-bold text-white">
                From logistics to web development.
              </h2>
            </div>

            {/* Career Story */}
            <div className="space-y-5 text-lg leading-relaxed text-gray-300">
              <p>
                I spent 10 years working in logistics before deciding it was
                time for a change. I wanted to work with technology, build
                things of my own, and turn an interest in web development into a
                career.
              </p>

              <p>
                I started with HTML, CSS and JavaScript, gradually moving into
                React, WordPress, Next.js and PHP. What started as something I
                was learning in my own time became a new direction I wanted to
                take seriously.
              </p>

              <p>
                Since then, I&apos;ve built my own projects and gained hands-on
                experience through voluntary web work, working with real
                websites, content and requirements rather than just tutorials.
              </p>

              <p>
                There&apos;s still plenty to learn, but that&apos;s part of the
                journey. I&apos;m continuing to build, improve and grow as a
                developer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </FadeInSection>
  );
};

export default About;
