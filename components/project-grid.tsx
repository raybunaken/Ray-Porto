"use client";

// TAMBAHKAN useEffect di sini
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import type { PortfolioProject } from "@/types/project";
import { getProjectTheme } from "@/lib/project-theme";

type ProjectGridProps = {
  projects: Array<
    PortfolioProject & {
      imageUrl?: string;
    }
  >;
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeTag, setActiveTag] = useState<string>("All");

  // FITUR BARU: Membaca URL untuk mencari ?tag=...
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tagFromUrl = params.get("tag");
      
      // Kalau di URL ada tag, aktifkan filter secara otomatis
      if (tagFromUrl) {
        setActiveTag(tagFromUrl);
      }
    }
  }, []);

  const tags = useMemo(() => {
    const allTags = projects.flatMap((project) => project.tags ?? []);
    return ["All", ...Array.from(new Set(allTags))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeTag === "All") {
      return projects;
    }

    return projects.filter((project) => project.tags?.includes(activeTag));
  }, [activeTag, projects]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-gray-200 pb-5">
        {tags.map((tag) => {
          const isActive = activeTag === tag;

          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`border px-3 py-1.5 text-xs uppercase tracking-[0.2em] transition-all ${
                isActive
                  ? "border-[#008080] bg-[color:rgba(0,128,128,0.08)] text-[#008080]"
                  : "border-gray-200 text-gray-500 hover:border-gray-300 hover:text-[#008080]"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => {
          const theme = getProjectTheme(project.category);

          return (
            <article
              key={project._id}
              className={`group flex h-full flex-col overflow-hidden border border-gray-200 bg-white shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_18px_50px_rgba(15,23,42,0.08)] hover:ring-4 ${theme.accentRing}`}
            >
              <div className={`relative aspect-[4/3] border-b border-gray-200 ${theme.surface}`}>
                {project.imageUrl ? (
                  <>
                    <Image src={project.imageUrl} alt={project.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />
                  </>
                ) : (
                  <div className="flex h-full items-end justify-between p-5">
                    <span className={`text-5xl font-bold leading-none transition-transform duration-300 group-hover:translate-x-1 ${theme.monogramText}`}>
                      {project.title
                        .split(" ")
                        .slice(0, 2)
                        .map((word) => word.charAt(0))
                        .join("")}
                    </span>
                    <span className={`uppercase text-xs tracking-[0.3em] ${theme.accentSoftText}`}>Archive</span>
                  </div>
                )}

                {project.category ? (
                  <div className="absolute left-5 top-5">
                    <span className={`inline-flex bg-white/95 backdrop-blur-sm border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] shadow-sm ${theme.accentChip}`}>
                      {project.category}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags?.map((tag) => (
                    <span
                      key={`${project._id}-${tag}`}
                      className="border border-gray-200 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-[2.15rem] font-bold leading-[1.08] text-gray-900 transition-colors duration-300 group-hover:text-gray-950 md:text-[2rem] xl:text-[1.9rem]">
                  {project.title}
                </h3>
                
                <p className="mt-5 flex-1 text-[1.02rem] leading-8 text-gray-600 xl:text-[0.98rem] xl:leading-8 line-clamp-4">
                  {project.description}
                </p>

                {project.builtIn ? (
                  <div className={`mt-6 border-t pt-5 ${theme.accentBorder}`}>
                    <div className="flex items-center gap-3">
                      <span className={`h-2.5 w-2.5 rounded-full ${theme.accentDot}`} />
                      <p className="text-[0.95rem] tracking-[0.04em] text-gray-500 xl:text-[0.9rem]">
                        Built in <span className={`font-medium ${theme.accentStrongText}`}>{project.builtIn}</span>
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="mt-7 flex flex-wrap gap-5">
                  <Link
                    href={project.slug?.current ? `/projects/${project.slug.current}` : `#${project._id}`}
                    className="inline-flex uppercase text-sm tracking-[0.2em] text-gray-900 hover:text-[var(--accent)]"
                  >
                    View Details
                  </Link>

                  {project.projectUrl ? (
                    <Link
                      href={project.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex uppercase text-sm tracking-[0.2em] text-gray-500 hover:text-[var(--accent)]"
                    >
                      External Link
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}