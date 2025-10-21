export const getCourses = () =>
  Promise.resolve([
    { id: 1, title: "Math 101", teacher: "John Doe" },
    { id: 2, title: "Science 101", teacher: "Jane Smith" },
  ]);

export const getStudents = () =>
  Promise.resolve([
    { id: 1, name: "Student A" },
    { id: 2, name: "Student B" },
  ]);
