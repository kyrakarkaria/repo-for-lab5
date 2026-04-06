import React, { useState } from "react";
import "../App.css"; // Importing the CSS file

const Courses = () => {
  // Using useState Hook to manage enrollment count
  const [enrolledCount, setEnrolledCount] = useState(0);

  const handleEnroll = () => {
    setEnrolledCount(enrolledCount + 1);
  };

  return (
    <div className="page-content">
      <h2>Available Courses</h2>
      <p>You are currently enrolled in: <strong>{enrolledCount}</strong> courses.</p>
      
      <div className="course-card">
        <h3>React for Beginners</h3>
        <p>Learn the basics of React, Components, and Hooks.</p>
        <button className="btn-enroll" onClick={handleEnroll}>Enroll Now</button>
      </div>

      <div className="course-card">
        <h3>Advanced JavaScript</h3>
        <p>Master ES6+, Async/Await, and functional programming.</p>
        <button className="btn-enroll" onClick={handleEnroll}>Enroll Now</button>
      </div>
    </div>
  );
};

export default Courses;