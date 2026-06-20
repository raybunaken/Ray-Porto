import type { Image } from "sanity";

export type PortfolioProject = {
  _id: string;
  title: string;
  slug?: {
    current: string;
  };
  category?: string;
  mainImage?: Image;
  screenshots?: Image[];
  description: string;
  tags?: string[];
  builtIn?: string;
  projectUrl?: string;
};
