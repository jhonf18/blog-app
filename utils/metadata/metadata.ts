import { THEME } from "../config/theme";

const link = process.env.BASE_APP_URL;
const app = "Math Dev";
const description = "This is my personal blog";
const author = "Jhon Perez";

const urlImage =
  "https://res.cloudinary.com/dsvy4oeqc/image/upload/v1674192461/educate-cancer/screenshot-index-lscc_kjhaay.png";
const typeImage = "image/png";

export const imageMetadata = {
  url: urlImage,
  type: typeImage,
  widthImage: 1280,
  heightImage: 720,
};
export const metadata = {
  settings: {
    robots: "index, follow",
    disallow: "/admin", //  separate pages with commas
    color: THEME.primary.DEFAULT,
    locale: "es_CO",
    lang: "en",
  },
  tags: {
    title: app,
    titleTemplate: `%s | ${app}`,
    description,
    rating: "general ",
    keywords: ["Mathematics", "Education", "Blog", "Software", "Jhon Perez"],
    author,
    publisher: app,
    language: "english",
  },
  og: {
    type: "website",
    siteName: app,
    url: link,
    title: app,
    description,
    image: {
      url: urlImage,
      width: 1280,
      height: 720,
      type: typeImage,
    },
  },
  twitter: {
    creator: "@prjhonf",
    site: "@prjhonf",
    url: `https://twitter.com/prjhonf`,
  },
};
