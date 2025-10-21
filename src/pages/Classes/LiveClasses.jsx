import React, { useEffect, useState } from "react";

const mockData = {
  BSEB: {
    "9th": ["Math", "Science"],
    "10th": ["Math", "Science"],
    "11th": ["Physics", "Chemistry"],
    "12th": ["Physics", "Biology"],
  },
  CBSE: {
    "9th": ["Math", "Science"],
    "10th": ["Math", "English"],
    "11th": ["Physics", "Economics"],
    "12th": ["Chemistry", "Biology"],
  },
  Professional: {
    "Course List": ["CA Foundation", "Digital Marketing", "Web Development"],
  },
};

const mockLiveClasses = [
  {
    id: "live_1",
    board: "CBSE",
    classLevel: "10th",
    subject: "Math",
    title: "Quadratic Equations",
    date: "2025-10-20",
    time: "10:00 AM",
    teacher: "Mr. Sharma",
    link: "#",
  },
  {
    id: "live_2",
    board: "BSEB",
    classLevel: "12th",
    subject: "Biology",
    title: "Human Reproduction",
    date: "2025-10-22",
    time: "2:00 PM",
    teacher: "Ms. Kapoor",
    link: "#",
  },
  {
    id: "live_3",
    board: "Professional",
    classLevel: "Course List",
    subject: "CA Foundation",
    title: "Accounts Basics",
    date: "2025-10-18",
    time: "11:00 AM",
    teacher: "Mr. Verma",
    link: "#",
  },
];

// 👇 NO CHANGES AT THE TOP (imports, mockData, mockLiveClasses...)

export default function LiveClasses() {
  const [selectedBoard, setSelectedBoard] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [filteredClasses, setFilteredClasses] = useState([]);
  const [filteredSubjects, setFilteredSubjects] = useState([]);
  const [displayedClasses, setDisplayedClasses] = useState([]);

  useEffect(() => {
    if (selectedBoard) {
      const classes = Object.keys(mockData[selectedBoard]);
      setFilteredClasses(classes);
      setSelectedClass("");
      setSelectedSubject("");
      setFilteredSubjects([]);
      setDisplayedClasses([]);
    }
  }, [selectedBoard]);

  useEffect(() => {
    if (selectedBoard && selectedClass) {
      const subjects = mockData[selectedBoard][selectedClass];
      setFilteredSubjects(subjects);
      setSelectedSubject("");
      setDisplayedClasses([]);
    }
  }, [selectedClass]);

  useEffect(() => {
    if (selectedBoard && selectedClass && selectedSubject) {
      const filtered = mockLiveClasses.filter(
        (cls) =>
          cls.board === selectedBoard &&
          cls.classLevel === selectedClass &&
          cls.subject === selectedSubject
      );
      setDisplayedClasses(filtered);
    }
  }, [selectedSubject]);

  const resetAll = () => {
    setSelectedBoard("");
    setSelectedClass("");
    setSelectedSubject("");
    setFilteredClasses([]);
    setFilteredSubjects([]);
    setDisplayedClasses([]);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Live Classes</h2>
      <p className="text-gray-600 mb-6">Start by selecting your board, class, and subject.</p>

      {/* Step 1: Select Board */}
      {!selectedBoard && (
        <div>
          <h3 className="font-medium mb-2">Select Board</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
            {Object.keys(mockData).map((board) => (
              <div
                key={board}
                className="cursor-pointer border rounded-lg p-4 text-center hover:shadow transition"
                onClick={() => setSelectedBoard(board)}
              >
                <h4 className="font-semibold">{board}</h4>
                  <p className="text-sm text-gray-500 mt-2">👉 Click on a board to continue</p>
              </div>
            ))}
          </div>
        
        </div>
      )}

      {/* Step 2: Select Class */}
      {selectedBoard && !selectedClass && (
        <div>
          <h3 className="font-medium mb-2">Select Class</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-2">
            {filteredClasses.map((cls) => (
              <div
                key={cls}
                className="cursor-pointer border rounded-lg p-4 text-center hover:shadow transition"
                onClick={() => setSelectedClass(cls)}
              >
                <h4 className="font-medium">{cls}</h4>
                <p className="text-sm text-gray-500 mt-2 whitespace-nowrap">👉 Click on a class to continue</p>
              </div>
            ))}
          </div>
          <button onClick={resetAll} className="text-blue-600 underline mt-4 block">
            ⬅ Back to Boards
          </button>
        </div>
      )}

      {/* Step 3: Select Subject */}
      {selectedBoard && selectedClass && !selectedSubject && (
        <div>
          <h3 className="font-medium mb-2">Select Subject</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-2">
            {filteredSubjects.map((subj) => (
              <div
                key={subj}
                className="cursor-pointer border rounded-lg p-4 text-center hover:shadow transition"
                onClick={() => setSelectedSubject(subj)}
              >
                <h4 className="font-medium">{subj}</h4>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-2">👉 Click on a subject to see live classes</p>
          <button onClick={resetAll} className="text-blue-600 underline mt-4 block">
            ⬅ Back to Class
          </button>
        </div>
      )}

      {/* Step 4: Show Classes */}
      {selectedBoard && selectedClass && selectedSubject && (
        <div>
          <div className="mb-4">
            <p className="text-gray-700 mb-2">
              Showing results for:{" "}
              <span className="font-semibold">
                {selectedBoard} / {selectedClass} / {selectedSubject}
              </span>
            </p>
            <button
              onClick={resetAll}
              className="text-blue-600 underline text-sm"
            >
              ⬅ Start Over
            </button>
          </div>

          {displayedClasses.length === 0 ? (
            <p className="text-gray-500">
              No live classes available for the selected subject.
            </p>
          ) : (
            <div className="space-y-4">
              {displayedClasses.map((cls) => (
                <div
                  key={cls.id}
                  className="p-4 border border-gray-300 rounded shadow-sm bg-white"
                >
                  <h3 className="text-lg font-bold">{cls.title}</h3>
                  <p className="text-sm text-gray-700">
                    📅 {cls.date} at 🕒 {cls.time}
                  </p>
                  <p className="text-sm text-gray-700">👨‍🏫 Teacher: {cls.teacher}</p>

                  <a
                    href={cls.link}
                    className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Join Class
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

