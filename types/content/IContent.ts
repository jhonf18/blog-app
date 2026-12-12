export type IProfileLink = {
  label: string;
  // Name of a Tabler icon, for example "tabler:brand-github"
  icon: string;
  url: string;
};

export type IBiographySection = {
  title: string;
  text: string;
};

export type IProfile = {
  name: string;
  headline: string;
  introduction: string;
  // Sections of the about page
  biography: IBiographySection[];
  // Address of the CV. With an empty one, the CV is not shown
  cvUrl: string;
  links: IProfileLink[];
  // Email of the privacy page, written so the bots that collect addresses do not read it
  contactEmail: string;
};

export type IProject = {
  title: string;
  description: string;
  // Technologies or topics
  tags: string[];
  url?: string;
  repositoryUrl?: string;
};

export type ICourseMaterialType = "exam" | "exercises" | "notes" | "other";

export type ICourseMaterial = {
  title: string; // "Midterm 1"
  type: ICourseMaterialType;
  // Semester, for example "2025-1"
  term: string;
  // External link to the file (Drive, GitHub...)
  url: string;
  solutionUrl?: string;
  // ISO date, for example "2025-03-05"
  date?: string;
  description?: string;
};

export type ICourse = {
  // Part of the address of the course, it cannot be repeated
  slug: string;
  title: string; // "Calculus I"
  institution: string; // "UIS", "UTS"
  description: string;
  tags: string[];
  materials: ICourseMaterial[];
};
