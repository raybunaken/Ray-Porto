import { client } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import { urlForImage } from "@/sanity/lib/image";
import { PROJECTS_QUERY, PROJECT_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import type { PortfolioProject } from "@/types/project";

export type HomeProject = PortfolioProject & {
  imageUrl?: string;
};

export const fallbackProjects: PortfolioProject[] = [
  {
    _id: "sentiment-map-reviews",
    title: "Sentiment & Aspect Mining for Map Reviews",
    slug: { current: "sentiment-aspect-map-reviews" },
    category: "NLP Analysis",
    description:
      "Pipeline deep learning untuk klasifikasi sentimen dan ekstraksi aspek dari ulasan peta digital. Dirancang untuk mengubah komentar mentah menjadi insight operasional yang bisa diprioritaskan oleh tim bisnis.",
    tags: ["Machine Learning", "Deep Learning", "NLP", "Python"],
    builtIn: "Google Colab",
    projectUrl: "https://example.com/sentiment-map-reviews"
  },
  {
    _id: "property-listing-scraper",
    title: "Automated Property Listing Intelligence",
    slug: { current: "automated-property-listing-intelligence" },
    category: "Property Data Intelligence",
    description:
      "Sistem scraper berbasis Selenium dan BeautifulSoup untuk mengumpulkan listing properti digital, membersihkan data, lalu meneruskannya ke alur monitoring harian untuk kebutuhan tracking dan analisis pasar.",
    tags: ["Web Scraping", "Selenium", "BeautifulSoup", "Data Pipeline"],
    builtIn: "Google Colab",
    projectUrl: "https://example.com/property-listing-intelligence"
  },
  {
    _id: "review-monitoring-dashboard",
    title: "Business Review Monitoring Dashboard",
    slug: { current: "business-review-monitoring-dashboard" },
    category: "Analytics Dashboard",
    description:
      "Dashboard Streamlit interaktif untuk memantau review bisnis, distribusi sentimen, dan indikator kualitas layanan. Fokus pada alur eksplorasi cepat untuk tim operasional dan sales.",
    tags: ["Streamlit", "Data Science", "Analytics", "Python"],
    builtIn: "Streamlit",
    projectUrl: "https://example.com/review-monitoring-dashboard"
  },
  {
    _id: "sales-ops-data-pipeline",
    title: "Sales Operations Tracking Pipeline",
    slug: { current: "sales-operations-tracking-pipeline" },
    category: "Operations Automation",
    description:
      "Alur data end-to-end untuk tracking performa listing, lead, dan aktivitas follow-up pada platform properti digital. Dibuat untuk mengurangi pekerjaan manual dan mempercepat pelaporan berkala.",
    tags: ["Data Pipeline", "Operations", "Python", "Automation"],
    builtIn: "Python Scripts",
    projectUrl: "https://example.com/sales-operations-tracking"
  },
  {
    _id: "hackathon-bi-prototype",
    title: "Digdaya X Hackathon BI 2026 Prototype",
    slug: { current: "digdaya-x-hackathon-bi-2026-prototype" },
    category: "Business Intelligence Prototype",
    description:
      "Prototype analitik dan eksplorasi data yang disiapkan untuk konteks hackathon, dengan fokus pada pemetaan masalah, pengolahan data cepat, dan penyajian insight yang mudah dipahami pemangku kepentingan.",
    tags: ["Hackathon", "Business Intelligence", "Data Science", "Prototype"],
    builtIn: "Google Colab",
    projectUrl: "https://example.com/digdaya-hackathon-prototype"
  },
  {
    _id: "support-knowledge-tool",
    title: "IT Support Knowledge Companion",
    slug: { current: "it-support-knowledge-companion" },
    category: "Knowledge Workflow Tool",
    description:
      "Konsep mini knowledge tool untuk merapikan troubleshooting pattern, klasifikasi issue, dan dokumentasi penyelesaian berdasarkan fondasi customer support dan sertifikasi Cisco IT Customer Support.",
    tags: ["Support", "Knowledge Base", "Python", "Workflow"],
    builtIn: "Python Notebook",
    projectUrl: "https://example.com/it-support-knowledge-companion"
  }
];

function withImageUrl(project: PortfolioProject): HomeProject {
  return {
    ...project,
    imageUrl: project.mainImage ? urlForImage(project.mainImage).width(1200).height(900).fit("crop").url() : undefined
  };
}

export async function getProjects(): Promise<HomeProject[]> {
  if (!isSanityConfigured) {
    return fallbackProjects.map(withImageUrl);
  }

  try {
    const projects = await client.fetch<PortfolioProject[]>(PROJECTS_QUERY, {}, { next: { revalidate: 60 } });

    if (!projects?.length) {
      return fallbackProjects.map(withImageUrl);
    }

    return projects.map(withImageUrl);
  } catch (error) {
    console.error("Failed to fetch Sanity projects:", error);
    return fallbackProjects.map(withImageUrl);
  }
}

export async function getProjectBySlug(slug: string): Promise<HomeProject | null> {
  if (!isSanityConfigured) {
    const fallbackProject = fallbackProjects.find((project) => project.slug?.current === slug);
    return fallbackProject ? withImageUrl(fallbackProject) : null;
  }

  try {
    const project = await client.fetch<PortfolioProject | null>(PROJECT_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60 } });

    if (project) {
      return withImageUrl(project);
    }

    const fallbackProject = fallbackProjects.find((item) => item.slug?.current === slug);
    return fallbackProject ? withImageUrl(fallbackProject) : null;
  } catch (error) {
    console.error(`Failed to fetch Sanity project for slug "${slug}":`, error);
    const fallbackProject = fallbackProjects.find((item) => item.slug?.current === slug);
    return fallbackProject ? withImageUrl(fallbackProject) : null;
  }
}
