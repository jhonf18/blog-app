import type { IProfile } from "~/types/content/IContent";

// Content of the home and about pages. These texts are a draft: replace them with your own
export const profile: IProfile = {
  name: "Jhon Perez",
  headline: "Mathematics and more...",
  introduction:
    "Welcome to my personal page. Here you can read my blog and see the projects I work on.",
  biography: [
    "I write about mathematics and software. In this page you can find my articles, my projects and a way to reach me.",
  ],
  // The file is in public/cv.pdf
  cvUrl: "/cv.pdf",
  links: [
    {
      label: "X",
      icon: "tabler:brand-x",
      url: "https://twitter.com/prjhonf",
    },
  ],
};
