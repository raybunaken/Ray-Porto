import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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

  return projects
    .filter((project) => project.slug?.current)
    .map((project) => ({
      slug: project.slug!.current
    }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Dzaky Portfolio"
    };
  }

  return {
    title: `${project.title} | Dzaky Portfolio`,
    description: project.description
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const theme = getProjectTheme(project.category);
  const screenshots = project.screenshots?.filter(Boolean) || [];

  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      <section className="border-b border-gray-200">
        <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 lg:px-12">
          <Link
            href="/#projects"
            className="inline-flex uppercase text-sm tracking-[0.2em] text-gray-500 hover:text-[var(--accent)]"
          >
            Back To Archive
          </Link>

          <div className="mt-8 grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {project.tags?.map((tag) => (
                  <span
                    key={`${project._id}-${tag}`}
                    className="border border-gray-200 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-gray-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-4">
                <p className="uppercase text-sm tracking-[0.3em] text-gray-500">Project Detail</p>
                {project.category ? (
                  <div className="flex items-center gap-3">
                    <span className={`h-2 w-2 rounded-full ${theme.accentDot}`} />
                    <p className={`text-sm uppercase tracking-[0.24em] ${theme.accentSoftText}`}>{project.category}</p>
                  </div>
                ) : null}
                <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">{project.title}</h1>
                <p className="max-w-3xl text-base leading-8 text-gray-600 md:text-lg">{project.description}</p>
              </div>
            </div>

            <div className={`grid gap-px border bg-gray-200 ${theme.accentBorder}`}>
              <div className="bg-white p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Status</p>
                <p className="mt-3 text-lg font-semibold text-gray-900">Available in portfolio archive</p>
              </div>
              <div className="bg-white p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Primary Focus</p>
                <p className="mt-3 text-lg font-semibold text-gray-900">{project.category || project.tags?.slice(0, 2).join(" & ") || "Project showcase"}</p>
              </div>
              <div className="bg-white p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Built In</p>
                <p className="mt-3 text-lg font-semibold text-gray-900">{project.builtIn || "Custom workspace"}</p>
              </div>
              <div className="bg-white p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">External Link</p>
                {project.projectUrl ? (
                  <Link
                    href={project.projectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex text-lg font-semibold text-gray-900 hover:text-[var(--accent)]"
                  >
                    Open live reference
                  </Link>
                ) : (
                  <p className="mt-3 text-lg font-semibold text-gray-900">Coming soon</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-200">
        <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 lg:px-12">
          <div className={`overflow-hidden border ${theme.accentBorder} ${theme.surface}`}>
            {project.imageUrl ? (
              <div className="relative aspect-[16/10]">
                <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
              </div>
            ) : (
              <div className="flex min-h-[360px] items-end justify-between p-8 md:p-10">
                <span className={`text-7xl font-bold leading-none ${theme.monogramText}`}>
                  {project.title
                    .split(" ")
                    .slice(0, 2)
                    .map((word) => word.charAt(0))
                    .join("")}
                </span>
                <span className={`uppercase text-sm tracking-[0.3em] ${theme.accentSoftText}`}>Minimalist Collector</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="border border-gray-200 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Overview</p>
            <p className="mt-5 text-base leading-8 text-gray-700">
              Project ini ditampilkan sebagai bagian dari arsip kerja yang menekankan kombinasi eksekusi teknis, struktur berpikir, dan
              penerjemahan kebutuhan operasional menjadi sistem yang lebih rapi.
            </p>
          </div>

          <div className="border border-gray-200 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Next Step</p>
            <p className="mt-5 text-base leading-8 text-gray-700">
              Kalau project ini nanti diisi lebih lengkap di Sanity, halaman ini akan otomatis ikut menampilkan versi konten terbarunya
              tanpa perlu mengubah route atau komponen detail.
            </p>
          </div>
        </div>
      </section>

      {screenshots.length > 0 ? (
        <section className="border-t border-gray-200">
          <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 lg:px-12">
            <div className="mb-8 space-y-3">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Project Screens</p>
              <h2 className="text-3xl font-bold text-gray-900">Screenshot yang memperlihatkan hasil dan tampilan project.</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {screenshots.map((image, index) => (
                <div key={`${project._id}-screenshot-${index}`} className={`overflow-hidden border ${theme.accentBorder} bg-white`}>
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={urlForImage(image).width(1600).height(1000).fit("crop").url()}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <SiteFooter />
    </main>
  );
}
