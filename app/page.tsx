import Link from "next/link";
import Image from "next/image";
import { ProjectGrid } from "@/components/project-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProjects } from "@/lib/projects";
import { urlForImage } from "@/sanity/lib/image";

export const revalidate = 60; // Revalidate setiap 60 detik

export default async function Home() {
  const projects = await getProjects();

  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      {/* ========================================= */}
      {/* HERO SECTION: Teks (Kiri) + Foto (Kanan) */}
      {/* ========================================= */}
      <section className="border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            
            {/* KOLOM KIRI: Teks & Socials */}
            <div className="flex flex-col">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#008080]">
                Hello, I'm Dzaky 👋
              </p>
              
              <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 md:text-5xl lg:text-[3.5rem]">
                Data & Systems Engineer.
              </h1>
              
              <p className="mb-10 max-w-xl text-[1.1rem] leading-[1.85] text-gray-600">
                Saya lulusan Teknik Informatika yang mengoleksi sistem, data, dan insight yang bisa dipakai. Fokus membangun pipeline yang rapi, otomatisasi tahan banting, dan antarmuka analitik yang membantu pengambilan keputusan.
              </p>

              {/* Tombol Utama */}
              <div className="mb-12 flex flex-wrap gap-4">
                <Link
                  href="#projects"
                  className="bg-gray-900 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#008080]"
                >
                  Lihat Project
                </Link>
                <Link
                  href="/studio"
                  className="border border-gray-200 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-gray-900 transition-colors hover:border-gray-900"
                >
                  Buka CMS
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex flex-col gap-4 border-t border-gray-200 pt-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                  Connect & Explore
                </p>
                <div className="flex flex-wrap gap-6">
                  <Link href="https://www.linkedin.com/in/dzaky-rayssa-buntoro-b13694318/" target="_blank" rel="noreferrer" className="text-sm font-bold uppercase tracking-[0.1em] text-gray-500 transition-colors hover:text-[#008080]">
                    LinkedIn ↗
                  </Link>
                  <Link href="https://github.com/raybunaken" target="_blank" rel="noreferrer" className="text-sm font-bold uppercase tracking-[0.1em] text-gray-500 transition-colors hover:text-[#008080]">
                    GitHub ↗
                  </Link>
                  <Link href="https://www.kaggle.com/dzakyrayssa" target="_blank" rel="noreferrer" className="text-sm font-bold uppercase tracking-[0.1em] text-gray-500 transition-colors hover:text-[#008080]">
                    Kaggle ↗
                  </Link>
                  <Link href="https://medium.com/@raybunaken" target="_blank" rel="noreferrer" className="text-sm font-bold uppercase tracking-[0.1em] text-gray-500 transition-colors hover:text-[#008080]">
                    Medium ↗
                  </Link>
                </div>
              </div>
            </div>

            {/* KOLOM KANAN: Foto Portrait */}
            <div className="relative mx-auto w-full max-w-[400px] lg:max-w-full lg:ml-auto">
              <div className="absolute -inset-3 bg-gray-50 border border-gray-200 translate-x-3 translate-y-3"></div>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-200 border border-gray-200">
                <Image
                  src="/dzaky_pp.jpg"
                  alt="Dzaky Profile"
                  fill
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                  priority
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* HIGHLIGHT BOXES */}
      {/* ========================================= */}
      <section className="border-b border-gray-200 bg-gray-50/30">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          <div className="border-b border-gray-200 p-8 md:border-b-0 md:border-r lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Background</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-gray-700">
              Informatics Engineering Graduate with strong foundations in IT support and data structures.
            </p>
          </div>
          <div className="border-b border-gray-200 p-8 md:border-b-0 md:border-r lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Current Focus</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-gray-700">
              Automation, analytics pipelines, web scraping, and ML-powered insight extraction using Python.
            </p>
          </div>
          <div className="p-8 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Tech Stack</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-gray-700">
              Python, Selenium, BeautifulSoup, Streamlit, Pandas, Next.js, and practical data tooling.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* PROJECT GRID SECTION */}
      {/* ========================================= */}
      <section id="projects">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12 lg:py-24">
          <div className="mb-16 grid gap-8 md:grid-cols-[1fr_1fr] lg:gap-12 text-left">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#008080]">
                Selected Projects
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                Arsip kerja yang rapi, teknis, dan siap berkembang.
              </h2>
            </div>
            <div className="flex items-end">
              <p className="text-[1.05rem] leading-relaxed text-gray-600">
                Data di bawah ini ditarik secara otomatis dari Sanity CMS. Filter menggunakan tag untuk melihat kategori project yang spesifik.
              </p>
            </div>
          </div>

          <ProjectGrid
            projects={projects.map((p) => ({
              ...p,
              imageUrl: p.mainImage ? urlForImage(p.mainImage).width(800).url() : undefined
            }))}
          />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}