import { groq } from "next-sanity";

export const PROJECTS_QUERY = groq`
  *[_type == "project"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    category,
    mainImage,
    screenshots,
    description,
    tags,
    builtIn,
    projectUrl
  }
`;

export const PROJECT_BY_SLUG_QUERY = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    category,
    mainImage,
    screenshots,
    description,
    tags,
    builtIn,
    projectUrl
  }
`;
