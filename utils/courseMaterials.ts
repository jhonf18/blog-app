import type { ICourse, ICourseMaterial } from "~/types/content/IContent";
import { courses, MATERIAL_TYPES } from "~/utils/content/courses";

export const getCourseBySlug = (slug: string): ICourse | undefined =>
  courses.find((course) => course.slug === slug);

// Semesters like "2025-1" are sorted as text, the most recent first
const compareTerms = (first: string, second: string): number =>
  second.localeCompare(first);

// Semesters with materials in the course, the most recent first
export const getCourseTerms = (course: ICourse): string[] =>
  [...new Set(course.materials.map((material) => material.term))].sort(
    compareTerms
  );

// Materials of the course by type, without the types that have none
export const groupMaterialsByType = (course: ICourse) =>
  MATERIAL_TYPES.map((materialType) => ({
    ...materialType,
    materials: course.materials
      .filter((material: ICourseMaterial) => material.type === materialType.type)
      .sort((first, second) => compareTerms(first.term, second.term)),
  })).filter(({ materials }) => materials.length > 0);

// For example "3 exams · 5 exercise lists"
export const countMaterials = (course: ICourse): string =>
  groupMaterialsByType(course)
    .map(
      ({ materials, singular, plural }) =>
        `${materials.length} ${materials.length === 1 ? singular : plural}`
    )
    .join(" · ");

export const groupCoursesByInstitution = (list: ICourse[]) =>
  [...new Set(list.map((course) => course.institution))].map((institution) => ({
    institution,
    courses: list.filter((course) => course.institution === institution),
  }));
