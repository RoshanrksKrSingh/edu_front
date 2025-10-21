// Mock data store (replace with DB/API calls in real app)
let courses = [
  {
    id: "course1",
    title: "React Basics",
    type: "recorded",
    ownerId: "teacher_123",
    sharedWith: ["student_001"],
    content: ["video1.mp4", "notes.pdf"],
  },
  // ... other courses
];

// Fetch courses by user role
export const getCoursesForUser = (user) => {
  if (user.role === "admin") {
    return courses; // Admin sees all courses
  }
  if (user.role === "teacher") {
    // Teacher sees own courses
    return courses.filter((c) => c.ownerId === user.id);
  }
  if (user.role === "student") {
    // Student sees courses shared with them
    return courses.filter((c) => c.sharedWith.includes(user.id));
  }
  return [];
};

// Create new course (Admin or Teacher)
export const createCourse = (user, courseData) => {
  if (user.role !== "admin" && user.role !== "teacher") {
    throw new Error("Unauthorized");
  }
  const newCourse = {
    id: "course_" + Date.now(),
    ...courseData,
    ownerId: user.role === "teacher" ? user.id : courseData.ownerId || null,
    sharedWith: courseData.sharedWith || [],
  };
  courses.push(newCourse);
  return newCourse;
};

// Update course (Admin or owner teacher)
export const updateCourse = (user, courseId, updatedData) => {
  const courseIndex = courses.findIndex((c) => c.id === courseId);
  if (courseIndex === -1) throw new Error("Course not found");

  const course = courses[courseIndex];

  if (
    user.role !== "admin" &&
    !(user.role === "teacher" && course.ownerId === user.id)
  ) {
    throw new Error("Unauthorized");
  }

  courses[courseIndex] = { ...course, ...updatedData };
  return courses[courseIndex];
};

// Delete course (Admin or owner teacher)
export const deleteCourse = (user, courseId) => {
  const courseIndex = courses.findIndex((c) => c.id === courseId);
  if (courseIndex === -1) throw new Error("Course not found");

  const course = courses[courseIndex];
  if (
    user.role !== "admin" &&
    !(user.role === "teacher" && course.ownerId === user.id)
  ) {
    throw new Error("Unauthorized");
  }

  courses.splice(courseIndex, 1);
  return true;
};

// Share course with student(s)
export const shareCourseWithStudents = (user, courseId, studentIds = []) => {
  const courseIndex = courses.findIndex((c) => c.id === courseId);
  if (courseIndex === -1) throw new Error("Course not found");

  const course = courses[courseIndex];
  if (
    user.role !== "admin" &&
    !(user.role === "teacher" && course.ownerId === user.id)
  ) {
    throw new Error("Unauthorized");
  }

  // Add new students to sharedWith (avoid duplicates)
  const updatedSharedWith = Array.from(
    new Set([...course.sharedWith, ...studentIds])
  );

  courses[courseIndex] = { ...course, sharedWith: updatedSharedWith };
  return courses[courseIndex];
};
