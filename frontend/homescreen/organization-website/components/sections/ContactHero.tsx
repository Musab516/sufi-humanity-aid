
import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative flex min-h-[220px] items-center justify-center overflow-hidden sm:min-h-[260px] lg:min-h-[280px]">
      <Image
        src="/images/water-hand-pump.jpg"
        alt="Community members using a water hand pump"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Transparent SHA green overlay */}
      <div className="absolute inset-0 bg-[#073d29]/75" />

      <div className="relative z-10 px-6 py-16 text-center">
        <h1
          className="text-4xl font-medium tracking-tight text-[#f5f2e9] sm:text-5xl lg:text-6xl"
          style={{ fontFamily: "var(--font-source-serif), serif" }}
        >
          Contact Us
        </h1>
      </div>
    </section>
  );
}
