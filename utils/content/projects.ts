import type { IProject } from "~/types/content/IContent";

// The first ones are also shown in the home page
export const projects: IProject[] = [
  {
    title: "Personal blog",
    description:
      "This site: a blog with comments, claps, search and an editor with code and formulas, with its own API.",
    technologies: ["Nuxt 3", "Tailwind CSS", "Clerk", "Express", "MongoDB"],
  },
];
