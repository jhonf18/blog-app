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
};

export type IProject = {
  title: string;
  description: string;
  // Technologies or topics
  tags: string[];
  url?: string;
  repositoryUrl?: string;
};
