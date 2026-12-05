interface Milestone {
  year: string;
  title: string;
  image: string;
}

const milestones: Milestone[] = [
  {
    year: "1995",
    title: "The beginning",
    image: "/images/sufi 5.jpg",
  },
  {
    year: "2000",
    title: "Growing through education",
     image: "/images/sufi p5.jpg",
  },
  {
    year: "2005",
    title: "Access to clean water",
    image: "/images/water-hand-pump.jpg",
  },
  {
    year: "2010",
    title: "Building sustainable communities",
     image: "/images/stories1.jpg",
  },
  {
    year: "2020",
    title: "A wider commitment",
    image: "/images/stories3.jpg",
  },
  {
    year: "2025",
    title: "Looking ahead",
     image: "/images/sufi-founder.jpg",
  },
];

export default function JourneyTimelineSection() {
  return (
    <section className="w-full bg-[#f8f7f2] px-6 py-16 sm:px-12 md:px-16 lg:px-20 xl:px-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b89a55]">
            Our Story
          </p>
          <h2
            className="mt-2 text-3xl font-medium leading-tight text-[#073d29] sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Journey
          </h2>
        </div>

        {/* Horizontal Timeline Grid */}
        <div className="relative mt-12">
          {/* Continuous Horizontal Track Line (Desktop) */}
          <div className="absolute left-0 right-0 top-[46px] hidden h-[2px] bg-[#b89a55]/85 lg:block" />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Centered Year */}
                <span
                  className="text-2xl font-medium text-[#073d29] transition-colors duration-300 group-hover:text-[#b89a55]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {milestone.year}
                </span>

                {/* Centered Circle Node */}
                <div className="relative z-10 mt-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#f8f7f2] bg-[#073d29] shadow-[0_0_0_1px_#b89a55] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#b89a55]" />

                {/* Centered Vertical Drop Stem to Top Middle of Image */}
                <div className="h-6 w-px bg-[#b89a55]/70" />

                {/* Image Overlay Card */}
                <div className="relative h-[270px] w-full overflow-hidden rounded-xl border border-[#b89a55]/40 bg-[#073d29] shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Background Image */}
                  <img
                    src={milestone.image}
                    alt={milestone.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Stronger Deep Forest Green Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#073d29] via-[#073d29]/80 to-[#073d29]/15" />

                  {/* Inner Gold Accent Frame */}
                  <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#b89a55]/30" />

                  {/* Overlaid Heading Positioned at ~3/4 Height */}
                  <div className="absolute inset-x-0 top-3/4 flex -translate-y-1/2 flex-col items-center px-4 text-center">
                    <span className="mb-2 h-0.5 w-6 bg-[#b89a55] transition-all duration-300 group-hover:w-10" />
                    <h3
                      className="text-base font-medium leading-snug text-[#f8f7f2]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {milestone.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}