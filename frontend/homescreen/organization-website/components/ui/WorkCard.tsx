type WorkCardProps = {
  title: string;
  description: string;
  image: string;
};

export default function WorkCard({
  title,
  description,
  image,
}: WorkCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* Image */}
      <div
        className="h-52 w-full bg-cover bg-center"
        style={{
          backgroundImage: `url(${image})`,
        }}
      />

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#073d29]">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#69716c]">
          {description}
        </p>

        <a
          href="#"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#073d29] transition group-hover:text-[#b89a55]"
        >
          Learn More
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </article>
  );
}