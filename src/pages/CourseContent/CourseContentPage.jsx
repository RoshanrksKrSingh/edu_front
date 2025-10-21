import React, { useEffect, useState } from "react";
import { getApprovedContentByCourse } from "../../services/contentService";

const CourseContentPage = ({ courseId }) => {
  const [content, setContent] = useState([]);

  useEffect(() => {
    const data = getApprovedContentByCourse(courseId);
    setContent(data);
  }, [courseId]);

  return (
    <div>
      <h2>Course Content</h2>
      {content.map((item) => (
        <div key={item.id}>
          <h4>{item.title}</h4>
          {item.type === "video" ? (
            <iframe src={item.fileUrl} title={item.title} />
          ) : (
            <a href={item.fileUrl} target="_blank" rel="noreferrer">Download Note</a>
          )}
        </div>
      ))}
    </div>
  );
};

export default CourseContentPage;
