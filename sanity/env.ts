export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-06-01";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "demo-project";
export const useCdn = true;
export const isSanityConfigured = projectId !== "demo-project";

