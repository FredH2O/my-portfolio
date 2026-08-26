import FadeInSection from "@/components/animations/FadeInSection";
import Form from "@/components/Form/Form";

const Contact = () => {
  return (
    <FadeInSection>
      <section className="container flex items-center justify-center min-h-screen px-4 py-20 m-auto">
        <div className="w-full max-w-2xl">
          {/* Intro */}
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-sky-500 uppercase">
              Get in touch
            </p>

            <h2 className="mb-4 text-4xl font-bold md:text-5xl">
              Let&apos;s build something{" "}
              <span className="italic text-sky-500">together.</span>
            </h2>

            <p className="max-w-lg mx-auto text-sm leading-6 text-slate-400 md:text-base">
              Have a project in mind, looking for a developer, or simply want to
              chat? I&apos;d love to hear from you.
            </p>
          </div>

          {/* Availability */}
          <div className="flex items-center justify-center gap-2 mb-6 text-sm text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Open to part-time & full-time opportunities</span>
          </div>

          {/* Form */}
          <div className="p-5 border rounded-xl border-slate-700/60 bg-slate-900/40 backdrop-blur-sm sm:p-8">
            <Form />
          </div>

          {/* Small footer */}
          <div className="mt-8 text-sm text-center text-slate-500">
            Dublin, Ireland · React · WordPress · PHP
          </div>
        </div>
      </section>
    </FadeInSection>
  );
};

export default Contact;
