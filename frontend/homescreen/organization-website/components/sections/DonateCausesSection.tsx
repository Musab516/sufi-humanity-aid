
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const causes = [
  {
    title: "Clean Water",
    description:
      "Help communities access clean water through water hand pumps and solar water wells.",
    image: "/images/water-hand-pump.jpg",
    alt: "Community water hand pump project",
    purpose: "Clean Water",
  },
  {
    title: "Food Assistance",
    description:
      "Support food distribution initiatives for families and communities in need.",
    image: "/images/sujawal-ration-distribution.jpg",
    alt: "Food ration distribution in Sujawal",
    purpose: "Food Assistance",
  },
  {
    title: "Community Support",
    description:
      "Help support community initiatives that respond to practical local needs.",
    image: "/images/korangi-distribution.jfif",
    alt: "Community support distribution in Korangi",
    purpose: "Community Support",
  },
];

export default function DonateCausesSection() {
  return (
    <section className="w-full bg-[#f5f2e9] px-6 py-10 sm:px-10 md:px-16 lg:px-20 lg:py-12 xl:px-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <h2
            className="text-4xl font-medium leading-tight text-[#073d29] sm:text-5xl"
            style={{ fontFamily: "var(--font-source-serif), serif" }}
          >
            Donate for a Cause
          </h2>
        </div>

        {/* Cause cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {causes.map((cause) => (
            <article
              key={cause.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="relative h-[190px] overflow-hidden">
                <Image
                  src={cause.image}
                  alt={cause.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3
                  className="text-2xl font-medium text-[#073d29]"
                  style={{ fontFamily: "var(--font-source-serif), serif" }}
                >
                  {cause.title}
                </h3>

                <p
                  className="mt-2 text-sm leading-6 text-[#65736b]"
                  style={{
                    fontFamily: "var(--font-libre-franklin), sans-serif",
                  }}
                >
                  {cause.description}
                </p>

                <Link
                  href={`/donate?cause=${encodeURIComponent(cause.purpose)}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#073d29] transition-colors hover:text-[#a58a4a]"
                  style={{
                    fontFamily: "var(--font-libre-franklin), sans-serif",
                  }}
                >
                  Donate to This Cause
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
