
export default function OurWorkHero() {
  return (
    <section className="w-full overflow-hidden bg-[#f8f7f2]">
      <div className="mx-auto grid min-h-[calc(100svh-104px)] max-w-7xl grid-cols-1 items-center px-6 py-8 sm:px-10 md:px-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4 lg:px-16 lg:py-3 xl:px-20">

        {/* LEFT — CONTENT */}
        <div className="relative z-10 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b89a55]">
            Our Work
          </p>

          <h1
            className="mt-3 text-4xl font-medium leading-[1.08] text-[#073d29] sm:text-5xl lg:text-[clamp(3.2rem,4.5vw,4.5rem)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Creating change
            <br />
            where it
            <br />
            matters most.
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-6 text-[#4d5752] sm:text-base sm:leading-7">
            We work alongside communities to create practical opportunities
            through education, clean water, housing and sustainable community
            development.
          </p>

          {/* IMPACT LINE */}
          <div className="mt-5 max-w-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-[#073d29]">
              <span>Our impact</span>
              <span className="text-[#b89a55]">Growing together</span>
            </div>

            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#dedbd2]">
              <div className="h-full w-[72%] rounded-full bg-[#d8b85c]" />
            </div>

            <p className="mt-2 text-xs text-[#69716c]">
              Supporting communities through long-term, practical action.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-5">
            <a
              href="#current-projects"
              className="inline-flex items-center justify-center rounded-md bg-[#d8b85c] px-6 py-3 text-sm font-semibold text-[#073d29] transition hover:bg-[#c9a94f]"
            >
              Explore Our Work
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>

        {/* RIGHT — IMAGE COMPOSITION */}
        <div className="relative mx-auto mt-5 h-[390px] w-full max-w-[560px] sm:h-[480px] lg:mt-0 lg:h-[min(72vh,620px)] lg:min-h-[500px]">

          {/* Large subtle circle behind */}
          <div className="absolute right-[5%] top-[6%] h-[300px] w-[300px] rounded-full border border-[#d8b85c]/30 sm:h-[400px] sm:w-[400px] lg:right-[3%] lg:top-[4%] lg:h-[440px] lg:w-[440px]" />

          {/* Small decorative circle */}
          <div className="absolute right-[8%] top-[2%] h-5 w-5 rounded-full border-2 border-[#d8b85c] sm:right-[10%] sm:h-6 sm:w-6" />

          {/* MAIN IMAGE */}
          <div className="absolute left-1/2 top-1/2 h-[275px] w-[275px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[7px] border-white shadow-lg sm:h-[370px] sm:w-[370px] lg:h-[420px] lg:w-[420px]">
            <img
              src="/images/sujawal-ration-distribution.jpg"
              alt="Community members receiving food assistance"
              className="h-full w-full object-cover"
            />
          </div>

          {/* TOP RIGHT SMALL IMAGE */}
          <div className="absolute right-[3%] top-[8%] h-[82px] w-[82px] overflow-hidden rounded-full border-4 border-white shadow-md sm:right-[5%] sm:h-[115px] sm:w-[115px] lg:right-[5%] lg:h-[125px] lg:w-[125px]">
            <img
              src="/images/hindu-community-ration-distribution.jpg"
              alt="Community support project"
              className="h-full w-full object-cover"
            />
          </div>

          {/* LEFT SMALL IMAGE */}
          <div className="absolute bottom-[14%] left-[2%] h-[88px] w-[88px] overflow-hidden rounded-full border-4 border-white shadow-md sm:bottom-[12%] sm:left-[5%] sm:h-[120px] sm:w-[120px]">
            <img
              src="/images/sufi p5.jpg"
              alt="Community members"
              className="h-full w-full object-cover"
            />
          </div>

          {/* SMALL GOLD DOT */}
          <div className="absolute left-[16%] top-[19%] h-3 w-3 rounded-full bg-[#d8b85c] sm:left-[15%] sm:h-4 sm:w-4" />

          {/* SMALL GREEN DOT */}
          <div className="absolute bottom-[19%] right-[12%] h-3 w-3 rounded-full bg-[#2b8a68] sm:h-4 sm:w-4" />

          {/* IMPACT BUBBLE — KEPT */}
          <div className="absolute bottom-[2%] right-[2%] rounded-2xl border border-white/30 bg-[#073d29]/90 px-4 py-3 shadow-lg backdrop-blur-sm sm:bottom-[5%] sm:right-[7%] sm:px-5 sm:py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d8b85c]">
              Communities
            </p>

            <p className="mt-1 text-2xl font-bold leading-none text-white">
              40+
            </p>

            <p className="mt-1 text-xs text-white/80">
              supported through our work
            </p>
          </div>

          {/* GOLD RING DETAIL */}
          <div className="absolute bottom-[8%] left-[20%] h-10 w-10 rounded-full border-2 border-[#d8b85c] sm:bottom-[10%] sm:left-[22%] sm:h-14 sm:w-14" />
        </div>
      </div>
    </section>
  );
}
