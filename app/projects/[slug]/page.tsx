import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProjectCarousel } from "@/components/project-carousel";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { getProjectTheme } from "@/lib/project-theme";
import { urlForImage } from "@/sanity/lib/image";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const projects = await getProjects();

  // Pastikan hanya mereturn project yang memiliki current slug valid
  return projects
    .filter((project) => project.slug && project.slug.current)
    .map((project) => ({
      slug: project.slug!.current,
    }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = params;
  
  try {
    const project = await getProjectBySlug(slug);
    if (!project) {
      return { title: "Project Not Found" };
    }
    return {
      title: `${project.title} | Dzaky Portfolio`,
      description: project.description
    };
  } catch (error) {
    return { title: "Error Loading Project" };
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = params;
  
  // Menambahkan try-catch agar tidak blank screen jika gagal fetch dari Sanity
  let project;
  try {
    project = await getProjectBySlug(slug);
  } catch (error) {
    console.error("Error fetching project:", error);
    notFound();
  }

  // Jika project tidak ditemukan berdasarkan slug, langsung buang ke halaman 404
  if (!project) {
    notFound();
  }

  const theme = getProjectTheme(project.category);
  
  const allImageUrls: string[] = [];
  
  if (project.mainImage) {
    allImageUrls.push(urlForImage(project.mainImage).width(1600).url());
  }
  
  if (project.screenshots && project.screenshots.length > 0) {
    project.screenshots.filter(Boolean).forEach((img) => {
      allImageUrls.push(urlForImage(img).width(1600).url());
    });
  }

  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      <section className="border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:px-12 lg:py-20">
          
          <Link
            href="/#projects"
            className="mb-10 inline-flex items-center gap-2 uppercase text-sm font-bold tracking-[0.2em] text-gray-400 transition-colors hover:text-[#008080]"
          >
            <span>←</span> Back To Archive
          </Link>

          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 items-start">
            
            {/* ========================================= */}
            {/* KOLOM KIRI: CAROUSEL & KOTAK INFO 2x2     */}
            {/* ========================================= */}
            <div className="lg:sticky lg:top-24 flex flex-col gap-8">
              
              <div className={`overflow-hidden border shadow-sm ${theme.accentBorder} ${theme.surface}`}>
                {allImageUrls.length > 0 ? (
                  <ProjectCarousel images={allImageUrls} title={project.title} />
                ) : (
                  <div className="flex min-h-[400px] items-end justify-between p-8 md:p-10">
                    <span className={`text-7xl font-bold leading-none ${theme.monogramText}`}>
                      {project.title.split(" ").slice(0, 2).map((word) => word.charAt(0)).join("")}
                    </span>
                    <span className={`uppercase text-sm tracking-[0.3em] ${theme.accentSoftText}`}>Archive</span>
                  </div>
                )}
              </div>

              <div className={`grid gap-px border bg-gray-200 sm:grid-cols-2 ${theme.accentBorder}`}>
                <div className="bg-white p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Status</p>
                  <p className="mt-2 text-[0.95rem] font-semibold text-gray-900">Portfolio Archive</p>
                </div>
                <div className="bg-white p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Primary Focus</p>
                  <p className="mt-2 text-[0.95rem] font-semibold text-gray-900">{project.category || "Showcase"}</p>
                </div>
                <div className="bg-white p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Built In</p>
                  <p className="mt-2 text-[0.95rem] font-semibold text-gray-900">{project.builtIn || "Custom"}</p>
                </div>
                <div className="bg-white p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">External Link</p>
                  {project.projectUrl ? (
                    <Link
                      href={project.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex text-[0.95rem] font-semibold text-gray-900 transition-colors hover:text-[#008080]"
                    >
                      Open Reference ↗
                    </Link>
                  ) : (
                    <p className="mt-2 text-[0.95rem] font-semibold text-gray-900">Coming soon</p>
                  )}
                </div>
              </div>

            </div>

            {/* ========================================= */}
            {/* KOLOM KANAN: TEKS, TAGS, & STORYTELLING   */}
            {/* ========================================= */}
            <div className="flex flex-col">
              {project.category ? (
                <div className="mb-4 flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${theme.accentDot}`} />
                  <p className={`text-[11px] font-bold uppercase tracking-[0.24em] ${theme.accentSoftText}`}>
                    {project.category}
                  </p>
                </div>
              ) : null}

              <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 md:text-5xl lg:text-5xl">
                {project.title}
              </h1>

              <div className="mb-8 flex flex-wrap gap-2.5">
                {project.tags?.map((tag) => (
                  <Link
                    key={`${project._id}-${tag}`}
                    href={`/?tag=${encodeURIComponent(tag)}`}
                    className="bg-gray-100 border border-gray-200 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-800 transition-colors hover:bg-[#008080] hover:text-white"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              <p className="text-[1.1rem] font-normal leading-[1.85] text-gray-600 whitespace-pre-line">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="bg-gray-50/30 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            <div className="border border-gray-200 bg-white p-8 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Overview</p>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-gray-600">
                Project ini ditampilkan sebagai bagian dari arsip kerja yang menekankan kombinasi eksekusi teknis, struktur berpikir, dan
                penerjemahan kebutuhan operasional menjadi sistem yang lebih rapi.
              </p>
            </div>

            <div className="border border-gray-200 bg-white p-8 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Next Step</p>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-gray-600">
                Kalau project ini nanti diisi lebih lengkap di Sanity, halaman ini akan otomatis ikut menampilkan versi konten terbarunya
                tanpa perlu mengubah route atau komponen detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}