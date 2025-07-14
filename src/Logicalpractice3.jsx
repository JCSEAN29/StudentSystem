import "./Style/student.css";
import { useState } from "react";

const StudentSummary = ({ studentToDisplay }) => {
  const studentPassed = studentToDisplay.filter(
    (student) => student.grade >= 75
  );

  const studentFailed = studentToDisplay.filter(
    (student) => student.grade < 75
  );

  return (
    <div className="summary-container">
      <div className="info-summary">
        <p>Enrolled Student: {studentToDisplay.length}</p>
        <p>Passed: {studentPassed.length}</p>
        <p>Failed: {studentFailed.length}</p>
      </div>
    </div>
  );
};

export default StudentSummary;
