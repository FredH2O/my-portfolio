function WhatIDo() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm uppercase tracking-widest text-slate-400">
          What I Do
        </p>

        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Building for the web.
        </h2>

        <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
          Practical, responsive websites and web applications, from frontend
          projects to WordPress sites. Whether starting with a blank page, an
          existing design, or a set of requirements, the focus is on getting the
          details right and bringing the original idea to life.
          <br />
          <br />
          Spacing, layout, typography and the smaller details all matter. The
          finished website should work well, look right, and most importantly,
          feel like it belongs to the client.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
        {/* Web Development */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 md:col-span-2 md:row-span-2">
          <span className="text-sm text-slate-400">01</span>

          <div className="mt-16">
            <h3 className="text-3xl font-semibold text-white">
              Web Development
            </h3>

            <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
              Modern web applications built with React and Next.js, with
              responsive layouts, reusable components and a focus on
              straightforward user experiences.
            </p>

            <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
              Frontends can connect with APIs, content management systems and
              other services to create something more than just a collection of
              static pages.
            </p>
          </div>
        </div>

        {/* WordPress */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <span className="text-sm text-slate-400">02</span>

          <h3 className="mt-8 text-xl font-semibold text-white">WordPress</h3>

          <p className="mt-3 leading-relaxed text-slate-400">
            WordPress websites, content editing and SEO optimisation, along with
            Elementor, Divi, custom themes and headless setups.
          </p>
        </div>

        {/* UI & Frontend */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <span className="text-sm text-slate-400">03</span>

          <h3 className="mt-8 text-xl font-semibold text-white">
            UI & Frontend
          </h3>

          <p className="mt-3 leading-relaxed text-slate-400">
            Responsive interfaces with careful attention to layout, typography,
            accessibility and the small details that make everything feel
            considered.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhatIDo;
