import type {
  ICourse,
  ICourseMaterialType,
} from "~/types/content/IContent";

// Order and names of the types of material
export const MATERIAL_TYPES: {
  type: ICourseMaterialType;
  label: string;
  // Used to count the materials, for example "3 exams"
  singular: string;
  plural: string;
}[] = [
  { type: "exam", label: "Exams", singular: "exam", plural: "exams" },
  {
    type: "exercises",
    label: "Exercise lists",
    singular: "exercise list",
    plural: "exercise lists",
  },
  { type: "notes", label: "Notes", singular: "set of notes", plural: "sets of notes" },
  { type: "other", label: "Other", singular: "other file", plural: "other files" },
];

// Each course is a subject in an institution, and each material has its own semester.
// The files are external links. For example:
//
// {
//   slug: "calculus-i-uis",
//   title: "Calculus I",
//   institution: "UIS",
//   description: "Limits, derivatives and their applications.",
//   tags: ["Calculus"],
//   materials: [
//     {
//       title: "Midterm 1",
//       type: "exam",
//       term: "2025-1",
//       url: "https://drive.google.com/...",
//       solutionUrl: "https://drive.google.com/...",
//       date: "2025-03-05",
//     },
//   ],
// }
export const courses: ICourse[] = [];
