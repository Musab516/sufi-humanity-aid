"use client";

import { useState } from "react";

const featuredProjects = [
  {
    id: 1,
    category: "Clean Water",
    title: "Clean Water Initiative",
    description:
      "Helping communities gain access to safe and reliable drinking water.",
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d",
  },
  {
    id: 2,
    category: "Education",
    title: "Education for Every Child",
    description:
      "Creating educational opportunities that help children and young people build stronger futures.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
  },
  {
    id: 3,
    category: "Housing",
    title: "Building Sustainable Homes",
    description:
      "Supporting families with safer homes and stronger living environments.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },
];

export default function FeaturedProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof featuredProjects)[number] | null
  >(null);

  return (
    <>
      <section
        id="featured-projects"
        className="w-full bg-white px-6 py-14 md:py-18 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">

          {/* HEADING ONLY */}
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b89a55]">
              Featured
            </p>

            <h2
              className="mt-2 text-4xl font-medium leading-tight text-[#073d29] sm:text-5xl"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Featured Projects
            </h2>
          </div>

          {/* PROJECTS */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-3xl border border-[#e3dfd4] bg-[#f8f7f2]"
              >
                {/* SMALL IMAGE */}
                <div className="h-[190px] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b89a55]">
                    {project.category}
                  </p>

                  <h3
                    className="mt-2 text-2xl font-medium leading-tight text-[#073d29]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#69716c]">
                    {project.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-5 inline-flex items-center border-b border-[#073d29] pb-1 text-xs font-semibold text-[#073d29] transition hover:border-[#b89a55] hover:text-[#b89a55]"
                  >
                    Learn More
                    <span className="ml-2">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT DETAIL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#073d29]/70 px-5 py-8 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#f8f7f2]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-[#073d29] shadow-md"
            >
              ×
            </button>

            <div className="h-[220px] overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b89a55]">
                {selectedProject.category}
              </p>

              <h3
                className="mt-3 text-3xl font-medium text-[#073d29] sm:text-4xl"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {selectedProject.title}
              </h3>

              <p className="mt-5 text-base leading-7 text-[#4d5752]">
                {selectedProject.description}
              </p>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="mt-7 rounded-full bg-[#073d29] px-6 py-3 text-sm font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}