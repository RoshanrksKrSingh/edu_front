// src/services/courseService.js

// 🔹 Mock Live Course DB
let coursesDB = [
  // BSEB
  {
    id: "bseb_math_9",
    title: "BSEB 9th Math Live",
    description: "Algebra and Geometry basics for Class 9",
    teacherId: "teacher_101",
    board: "BSEB",
    classLevel: "9th",
    subject: "Math",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_math_9",
    title: "BSEB 9th Math Live",
    description: "Algebra and Geometry basics for Class 9",
    teacherId: "teacher_101",
    board: "BSEB",
    classLevel: "9th",
    subject: "Math",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_math_9",
    title: "BSEB 9th Math Live",
    description: "Algebra and Geometry basics for Class 9",
    teacherId: "teacher_101",
    board: "BSEB",
    classLevel: "9th",
    subject: "Math",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_math_9",
    title: "BSEB 9th Math Live",
    description: "Algebra and Geometry basics for Class 9",
    teacherId: "teacher_101",
    board: "BSEB",
    classLevel: "9th",
    subject: "Math",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_math_9",
    title: "BSEB 9th Math Live",
    description: "Algebra and Geometry basics for Class 9",
    teacherId: "teacher_101",
    board: "BSEB",
    classLevel: "9th",
    subject: "Math",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_math_9",
    title: "BSEB 9th Math Live",
    description: "Algebra and Geometry basics for Class 9",
    teacherId: "teacher_101",
    board: "BSEB",
    classLevel: "9th",
    subject: "Math",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_science_10",
    title: "BSEB 10th Science Live",
    description: "Physics, Chemistry and Biology for Class 10",
    teacherId: "teacher_102",
    board: "BSEB",
    classLevel: "10th",
    subject: "Science",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_science_10",
    title: "BSEB 10th Science Live",
    description: "Physics, Chemistry and Biology for Class 10",
    teacherId: "teacher_102",
    board: "BSEB",
    classLevel: "10th",
    subject: "Science",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_science_10",
    title: "BSEB 10th Science Live",
    description: "Physics, Chemistry and Biology for Class 10",
    teacherId: "teacher_102",
    board: "BSEB",
    classLevel: "10th",
    subject: "Science",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_science_10",
    title: "BSEB 10th Science Live",
    description: "Physics, Chemistry and Biology for Class 10",
    teacherId: "teacher_102",
    board: "BSEB",
    classLevel: "10th",
    subject: "Science",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_science_10",
    title: "BSEB 10th Science Live",
    description: "Physics, Chemistry and Biology for Class 10",
    teacherId: "teacher_102",
    board: "BSEB",
    classLevel: "10th",
    subject: "Science",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_science_10",
    title: "BSEB 10th Science Live",
    description: "Physics, Chemistry and Biology for Class 10",
    teacherId: "teacher_102",
    board: "BSEB",
    classLevel: "10th",
    subject: "Science",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_physics_11",
    title: "BSEB 11th Physics Live",
    description: "Mechanics and Waves for Class 11",
    teacherId: "teacher_103",
    board: "BSEB",
    classLevel: "11th",
    subject: "Physics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "bseb_biology_12",
    title: "BSEB 12th Biology Live",
    description: "Human Physiology for Class 12",
    teacherId: "teacher_104",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    type: "live",
    isFree: true,
    price: 0,
  },

  // CBSE
  {
    id: "cbse_math_9",
    title: "CBSE 9th Math Live",
    description: "Live math problem solving for Class 9",
    teacherId: "teacher_201",
    board: "CBSE",
    classLevel: "9th",
    subject: "Math",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "cbse_english_10",
    title: "CBSE 10th English Live",
    description: "Literature and grammar preparation for Class 10",
    teacherId: "teacher_202",
    board: "CBSE",
    classLevel: "10th",
    subject: "English",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "cbse_economics_11",
    title: "CBSE 11th Economics Live",
    description: "Microeconomics and economic development",
    teacherId: "teacher_203",
    board: "CBSE",
    classLevel: "11th",
    subject: "Economics",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "cbse_chemistry_12",
    title: "CBSE 12th Chemistry Live",
    description: "Organic and inorganic chemistry for boards",
    teacherId: "teacher_204",
    board: "CBSE",
    classLevel: "12th",
    subject: "Chemistry",
    type: "live",
    isFree: true,
    price: 0,
  },

  // Professional
  {
    id: "pro_ca",
    title: "CA Foundation Live",
    description: "Fundamentals of accounting and law",
    teacherId: "teacher_301",
    board: "Professional",
    subject: "CA",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "pro_it",
    title: "IT Fundamentals Live",
    description: "Basics of networking, hardware and software",
    teacherId: "teacher_302",
    board: "Professional",
    subject: "IT",
    type: "live",
    isFree: true,
    price: 0,
  },
  {
    id: "pro_etc",
    title: "Digital Marketing Live",
    description: "SEO, social media and paid ads training",
    teacherId: "teacher_303",
    board: "Professional",
    subject: "ETC",
    type: "live",
    isFree: true,
    price: 0,
  },
];

// 🔹 Purchased Course Record: { userId: [courseId, courseId, ...] }
let purchasedCourses = {};

// 🔹 Simulate Delay
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

// 🔹 Fetch all courses
export const fetchCourses = async () => {
  await delay();
  return coursesDB.map((c) => ({ ...c }));
};

// 🔹 Simulate Buy/Enroll
export const buyCourse = async (courseId, user) => {
  await delay();
  if (!user?.id) throw new Error("User not logged in");

  const course = coursesDB.find((c) => c.id === courseId);
  if (!course) throw new Error("Course not found");

  if (!purchasedCourses[user.id]) {
    purchasedCourses[user.id] = [];
  }

  if (!purchasedCourses[user.id].includes(courseId)) {
    purchasedCourses[user.id].push(courseId);
  }

  return { success: true };
};

// 🔹 Access Check
export const hasUserPurchasedCourse = (courseId, userId) => {
  return purchasedCourses[userId]?.includes(courseId) || false;
};

// 🔹 Add Course
export const addCourse = async (courseData, user) => {
  await delay();
  const newCourse = {
    id: `course_${Math.random().toString(36).substr(2, 9)}`,
    ...courseData,
    teacherId: user?.role === "teacher" ? user.id : courseData.teacherId,
  };
  coursesDB.push(newCourse);
  return { ...newCourse };
};

// 🔹 Update Course
export const updateCourse = async (courseId, updatedData, user) => {
  await delay();
  const idx = coursesDB.findIndex((c) => c.id === courseId);
  if (idx < 0) throw new Error("Course not found");
  const existing = coursesDB[idx];
  if (user.role !== "admin" && existing.teacherId !== user.id) {
    throw new Error("Unauthorized");
  }
  const updated = { ...existing, ...updatedData };
  coursesDB[idx] = updated;
  return { ...updated };
};

// 🔹 Delete Course
export const deleteCourse = async (courseId, user) => {
  await delay();
  const idx = coursesDB.findIndex((c) => c.id === courseId);
  if (idx < 0) throw new Error("Course not found");
  const existing = coursesDB[idx];
  if (user.role !== "admin" && existing.teacherId !== user.id) {
    throw new Error("Unauthorized");
  }
  coursesDB.splice(idx, 1);
  return true;
};
