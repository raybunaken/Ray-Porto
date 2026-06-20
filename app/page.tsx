import Link from "next/link";
import { ProjectGrid } from "@/components/project-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProjects } from "@/lib/projects";

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      <section className="border-b border-gray-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.5fr_0.8fr] md:px-10 lg:px-12">
          <div className="space-y-8">
            <p className="uppercase text-sm tracking-[0.3em] text-gray-500">The Minimalist Collector</p>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
                Portfolio seorang lulusan Teknik Informatika yang mengoleksi sistem, data, dan insight yang bisa dipakai.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
                Saya fokus di Python, data science, machine learning, web scraping, dan Streamlit. Saya menikmati membangun
                pipeline yang rapi, otomasi yang tahan dipakai, dan antarmuka yang membantu orang mengambil keputusan lebih cepat.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="border border-gray-900 px-5 py-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-900 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Lihat Project
              </Link>
              <Link
                href="/studio"
                className="border border-gray-200 px-5 py-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-900 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Buka CMS
              </Link>
            </div>
          </div>

          <div className="grid gap-px border border-gray-200 bg-gray-200">
            <div className="bg-white p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Background</p>
              <p className="mt-3 text-lg font-semibold text-gray-900">Informatics Engineering Graduate</p>
            </div>
            <div className="bg-white p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Current Focus</p>
              <p className="mt-3 text-lg font-semibold text-gray-900">Automation, analytics pipelines, and ML-powered insight extraction</p>
            </div>
            <div className="bg-white p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Experience Highlights</p>
              <p className="mt-3 text-lg font-semibold text-gray-900">Digital property operations, BI hackathon prototype work, and IT support foundations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-200">
        <div className="mx-auto grid max-w-7xl gap-px border-x border-gray-200 bg-gray-200 md:grid-cols-3">
          {[
            "Python, Selenium, BeautifulSoup, Streamlit, and practical data tooling.",
            "Machine learning and sentiment analysis projects focused on review intelligence.",
            "Operational thinking shaped by tracking, sales support, and reporting workflows."
          ].map((item) => (
            <div key={item} className="bg-white p-6 md:p-8">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Collection Note</p>
              <p className="mt-4 text-base leading-7 text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="uppercase text-sm tracking-[0.3em] text-gray-500">Selected Projects</p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Arsip kerja yang rapi, teknis, dan siap berkembang.</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-gray-600">
            Data di bawah ini akan otomatis mengambil konten dari Sanity jika environment variable sudah diisi. Kalau belum, halaman tetap
            tampil lengkap memakai dummy data yang disusun sesuai profil kamu.
          </p>
        </div>

        <ProjectGrid projects={projects} />
      </section>

      <section className="border-t border-gray-200">
        <div className="mx-auto grid max-w-7xl gap-px border-x border-gray-200 bg-gray-200 md:grid-cols-2">
          <div className="bg-white p-8 md:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Capabilities</p>
            <ul className="mt-5 space-y-3 text-base text-gray-800">
              <li>Python untuk otomasi, scraping, analisis, dan integrasi data.</li>
              <li>Machine learning untuk klasifikasi sentimen dan ekstraksi insight.</li>
              <li>Streamlit untuk dashboard interaktif dan delivery yang cepat.</li>
              <li>Operational mindset dari pengalaman tracking dan sales support.</li>
            </ul>
          </div>
          <div className="bg-white p-8 md:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Best Fit</p>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-700">
              Cocok untuk peran yang membutuhkan kombinasi eksekusi teknis, rasa ingin tahu pada data, dan kemampuan menerjemahkan masalah
              operasional menjadi sistem yang lebih efisien.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
