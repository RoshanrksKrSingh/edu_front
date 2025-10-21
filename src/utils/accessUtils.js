import { hasUserPurchasedCourse } from "../services/courseService";

/**
 * Checks if a student can access a course.
 * @param {Object} course - The course object.
 * @param {Object} student - The user object (student).
 * @returns {boolean} - True if access is granted.
 */
export function canStudentAccessCourse(course, student) {
  if (!student || student.role !== "student") return false;

  // Grant access if free
  if (course.isFree || course.price === 0) return true;

  // Check if student has purchased the course
  return hasUserPurchasedCourse(course.id, student.id);
}
