import type { IProject } from "~/types/content/IContent";

// The first ones are also shown in the home page
export const projects: IProject[] = [
  {
    title: "Conjugacy in countable dynamical systems with a dense orbit",
    description:
      "My master's thesis. We prove that every countable compact metric space admits a dynamical system with a dense orbit, and we obtain some Borel reductions in this class of maps using descriptive set theory.",
    tags: ["Dynamical systems", "Topology", "Descriptive set theory"],
  },
  {
    title: "Personal blog",
    description:
      "This site: a blog with comments, claps, search and an editor with code and formulas, with its own API. I started programming both the backend and the frontend on my own, and finished them with the help of Claude.",
    tags: ["Nuxt 3", "Tailwind CSS", "Clerk", "Express", "MongoDB"],
  },
  {
    title: "The Ellis semigroup of a dynamical system",
    description:
      "My undergraduate final project, about dynamical systems on countable compact metric spaces, advised by Professor Carlos Uzcátegui. It received an honorary distinction (5.0 / 5.0).",
    tags: ["Topology", "Dynamical systems"],
  },
  {
    title: "Enumerations of N × N and dynamical systems with dense orbit",
    description:
      "A talk at the XII Northeast Symposium of Mathematics (Bucaramanga, 2023).",
    tags: ["Dynamical systems", "Talk"],
  },
];
