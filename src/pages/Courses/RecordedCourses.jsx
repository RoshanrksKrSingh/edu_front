import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { ThemeContext } from "../../context/ThemeContext";
import { getCoursesForUser } from "../../services/contentService";
import { canStudentAccessCourse } from "../../utils/accessUtils";
import { buyCourse } from "../../services/courseService";

const CLASS_ORDER = ["9th", "10th", "11th", "12th"];
const BOARDS = ["BSEB", "CBSE", "Professional"];

export default function RecordedCourses() {
  const { user } = useContext(AuthContext);
  const { muiTheme } = useContext(ThemeContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedBoard, setSelectedBoard] = useState("BSEB");

  useEffect(() => {
    setLoading(true);
    // Simulate async fetch or adapt if getCoursesForUser is async
    const filtered = getCoursesForUser(user).filter(
      (c) => c.type === "recorded"
    );
    setCourses(filtered);
    setLoading(false);
  }, [user]);

  const handleBuy = async (courseId) => {
    if (!user) {
      alert("Please login first");
      return;
    }
    setLoading(true);
    try {
      await buyCourse(courseId, user);
      // Refresh courses after buy
      const refreshed = getCoursesForUser(user).filter(
        (c) => c.type === "recorded"
      );
      setCourses(refreshed);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const groupedCoursesByClass = () => {
    if (selectedBoard === "Professional") {
      return null;
    }
    const filtered = courses.filter((c) => c.board === selectedBoard);
    const groups = {};
    CLASS_ORDER.forEach((cls) => {
      groups[cls] = filtered.filter((c) => c.classLevel === cls);
    });
    return groups;
  };

  const groupedCourses = groupedCoursesByClass();

  return (
    <div
      className="px-4 min-h-screen"
      style={{
        backgroundColor: muiTheme.palette.background.default,
        color: muiTheme.palette.text.primary,
        transition: "background-color 0.3s, color 0.3s",
      }}
    >
      <h2 className="text-2xl font-bold mb-6">Recorded Courses</h2>

      {/* Board Tabs */}
      <div className="flex flex-wrap gap-6 mb-4 items-center">
        {BOARDS.map((board) => {
          const selected = selectedBoard === board;
          return (
            <div key={board} className="flex flex-col items-center">
              <button
                onClick={() => setSelectedBoard(board)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold transition-all duration-200 ease-in-out
                  ${
                    selected
                      ? "bg-blue-600 text-white shadow-lg scale-105"
                      : "bg-gray-200 text-gray-800 hover:bg-gray-300 hover:shadow-md"
                  }
                `}
                style={{ cursor: "pointer", userSelect: "none" }}
                aria-label={`View ${board} courses`}
              >
                <span>{board}</span>
                <span aria-hidden="true" className="text-xl font-bold">
                  →
                </span>
              </button>
              <small
                className="mt-1 text-xs text-gray-500 select-none"
                style={{ userSelect: "none" }}
              >
                Click to explore courses
              </small>
            </div>
          );
        })}
      </div>

      {loading ? (
        <p style={{ color: muiTheme.palette.text.secondary }}>Loading courses...</p>
      ) : selectedBoard === "Professional" ? (
        courses.filter((c) => c.board === "Professional").length === 0 ? (
          <p style={{ color: muiTheme.palette.text.secondary }}>
            No recorded courses available for <strong>{selectedBoard}</strong>.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses
              .filter((c) => c.board === "Professional")
              .map((course) => {
                const hasAccess = canStudentAccessCourse(course, user);
                return (
                  <CourseCard
                    key={course.id}
                    course={course}
                    hasAccess={hasAccess}
                    loading={loading}
                    onBuy={() => handleBuy(course.id)}
                    muiTheme={muiTheme}
                  />
                );
              })}
          </div>
        )
      ) : (
        Object.entries(groupedCourses).map(([classLevel, coursesForClass]) => (
          <div key={classLevel} className="mb-10">
            <h3
              className="text-xl font-semibold mb-4"
              style={{ color: muiTheme.palette.text.primary }}
            >
              Class {classLevel}
            </h3>

            {coursesForClass.length === 0 ? (
              <p style={{ color: muiTheme.palette.text.secondary }}>
                No courses available for Class {classLevel}.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {coursesForClass.map((course) => {
                  const hasAccess = canStudentAccessCourse(course, user);
                  return (
                    <CourseCard
                      key={course.id}
                      course={course}
                      hasAccess={hasAccess}
                      loading={loading}
                      onBuy={() => handleBuy(course.id)}
                      muiTheme={muiTheme}
                    />
                  );
                })}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

function CourseCard({ course, hasAccess, loading, onBuy, muiTheme }) {
  return (
    <div
      className="rounded-xl border shadow-sm p-5 flex flex-col justify-between transition hover:shadow-md"
      style={{
        backgroundColor: muiTheme.palette.background.paper,
        borderColor:
          muiTheme.palette.mode === "dark"
            ? muiTheme.palette.divider
            : "#e5e7eb", // Tailwind gray-200 light fallback
        color: muiTheme.palette.text.primary,
      }}
    >
      <div>
        <h3
          className="text-lg font-semibold mb-2"
          style={{ color: muiTheme.palette.text.primary }}
        >
          {course.title}
        </h3>
        <p
          className="text-sm mb-3"
          style={{
            color: muiTheme.palette.text.secondary || muiTheme.palette.text.primary,
          }}
        >
          {course.description || "No description available."}
        </p>

        {(course.board === "BSEB" || course.board === "CBSE") && (
          <div
            className="text-sm mb-2"
            style={{
              color: muiTheme.palette.text.secondary || muiTheme.palette.text.primary,
            }}
          >
            🎓 <strong>Class:</strong> {course.classLevel || "N/A"} | 📚{" "}
            <strong>Subject:</strong> {course.subject || "N/A"}
          </div>
        )}

        {course.board === "Professional" && (
          <div
            className="text-sm mb-2"
            style={{
              color: muiTheme.palette.text.secondary || muiTheme.palette.text.primary,
            }}
          >
            💼 <strong>Type:</strong> {course.subject || "Professional"}
          </div>
        )}

        <p
          className="text-sm"
          style={{ color: muiTheme.palette.text.secondary || muiTheme.palette.text.primary }}
        >
          Instructor: {course.ownerId || "N/A"}
        </p>
      </div>

      <div className="mt-4">
        {hasAccess ? (
          <button
            className="w-full px-4 py-2 rounded"
            style={{
              backgroundColor: "#22c55e", // green-500
              color: "#fff",
            }}
          >
            Start Course
          </button>
        ) : (
          <button
            disabled={loading}
            onClick={onBuy}
            className="w-full px-4 py-2 rounded disabled:opacity-50"
            style={{
              backgroundColor: muiTheme.palette.primary.main,
              color: muiTheme.palette.primary.contrastText,
            }}
          >
            {course.price === 0 ? "Enroll for Free" : `Buy ₹${course.price}`}
          </button>
        )}
      </div>
    </div>
  );
}
