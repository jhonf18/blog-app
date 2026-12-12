import type { IProfile } from "~/types/content/IContent";

// Content of the home and about pages
export const profile: IProfile = {
  name: "Jhon Perez",
  headline: "Mathematician, lecturer and web developer",
  introduction:
    "I'm a mathematician and university lecturer, and I plan to start a PhD in 2028. I'm interested in topology and dynamical systems, and I also build web applications.",
  biography: [
    {
      title: "Education",
      text: "I hold a B.Sc. and an M.Sc. in Mathematics from the Industrial University of Santander (UIS, Colombia). My goal is to start a PhD in 2028.",
    },
    {
      title: "Teaching",
      text: "I currently teach at the UIS as an adjunct lecturer and at the Universitaria Tecnológica de Santander (UTS) half-time. As a student, I was a teaching assistant at the UIS from 2020 to 2022 in Calculus, Linear Algebra, Set Theory and Real Analysis.",
    },
    {
      title: "Research",
      text: "My research interests lie in the intersection of topology, dynamical systems and descriptive set theory. My master's thesis is about conjugacy in countable dynamical systems with a dense orbit, and my undergraduate final project, on the Ellis semigroup of a dynamical system, received an honorary distinction.",
    },
    {
      title: "Programming",
      text: "I have been teaching myself programming since 2017, mainly web development with Python, JavaScript, Vue and React. This site is one of those projects: I started programming both its backend and frontend on my own, and finished it with the help of Claude.",
    },
  ],
  // The file is in public/cv.pdf
  cvUrl: "/cv.pdf",
  contactEmail: "prjhonf [at] gmail [dot] com",
  links: [
    {
      label: "GitHub",
      icon: "tabler:brand-github",
      url: "https://github.com/jhonf18",
    },
    {
      label: "X",
      icon: "tabler:brand-x",
      url: "https://twitter.com/prjhonf",
    },
  ],
};
