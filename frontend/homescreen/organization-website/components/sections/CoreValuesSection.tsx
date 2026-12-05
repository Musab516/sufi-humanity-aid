
import {
  HeartHandshake,
  Landmark,
  Sprout,
  Users,
} from "lucide-react";

const values = [
  {
    title: "People First",
    description:
      "We listen to communities, understand their needs and put people at the heart of everything we do.",
    Icon: HeartHandshake,
  },
  {
    title: "Integrity",
    description:
      "We believe in honest relationships, responsible decisions and transparency in the way we work.",
    Icon: Landmark,
  },
  {
    title: "Sustainability",
    description:
      "We focus on practical solutions that create lasting opportunities and meaningful change.",
    Icon: Sprout,
  },
  {
    title: "Collaboration",
    description:
      "We work alongside communities, partners and supporters because meaningful change is built together.",
    Icon: Users,
  },
];

export default function CoreValuesSection() {
  return (
    <section className="w-full bg-[#f8f7f2] px-8 py-16 sm:px-12 md:px-16 md:py-20 lg:px-20 lg:py-24 xl:px-24">
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADING */}
        <div className="mb-12 text-center md:mb-16">
          <h2
            className="text-3xl font-medium text-[#073d29] sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The values behind our work.
          </h2>
        </div>

        {/* VALUES */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-0">
          {values.map(({ title, description, Icon }, index) => (
            <div
              key={title}
              className={`flex flex-col items-start ${
                index !== 0 ? "lg:border-l lg:border-[#d8d3c7] lg:pl-8" : ""
              } ${index !== values.length - 1 ? "lg:pr-8" : ""}`}
            >
              {/* TITLE AND ICON */}
              <div className="flex w-full items-center justify-between gap-3">
                <h3
                  className="text-2xl font-medium text-[#073d29]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {title}
                </h3>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d8d3c7] bg-white">
                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className="text-[#073d29]"
                  />
                </div>
              </div>

              {/* GOLD ACCENT */}
              <div className="mt-4 h-[2px] w-9 bg-[#b89a55]" />

              {/* DESCRIPTION */}
              <p className="mt-4 max-w-xs text-sm leading-7 text-[#59645d]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
