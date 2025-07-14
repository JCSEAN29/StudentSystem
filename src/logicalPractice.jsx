import { useState } from "react";
import "./Style/student.css";

const SaveStudent = ({ onSaveStudent }) => {
  const [studentName, setName] = useState("");
  const [studentLastName, setLastName] = useState("");
  const [studentSection, setSection] = useState("");
  const [studentYear, setYear] = useState("");
  const [studentGrade, setGrade] = useState("");
  const [studentID, setID] = useState("");

  //Invalid Message Store
  const invalid = [];

  //Validation Rules
  const validName = /^(?!.*  )(?:[A-Z][a-zA-Z ]{1,29}|[a-z ]{2,30})$/;
  const validSection = /^[A-Z]{2,10}-[A-Z]{1}$/;
  const validStudentID = /^([1-9][\d]{8}|\d{3}-\d{3}-\d{3})$/;
  const validSelectYear = /^.{1,40}$/;
  const validstudentGrade = /^\d{1,3}$/;
  const Register = () => {
    const newStudent = {
      name: studentName,
      lastname: studentLastName,
      section: studentSection,
      year: studentYear,
      ID: studentID,
      grade: studentGrade,
    };

    const hasEmptyField = Object.values(newStudent).some(
      (student) => student === ""
    );

    if (hasEmptyField) {
      alert("Please complete the Enrollment Input");
    } else if (
      !validName.test(studentName) ||
      !validName.test(studentLastName) ||
      !validStudentID.test(studentID) ||
      !validSection.test(studentSection) ||
      !validstudentGrade.test(studentGrade) ||
      studentGrade < 0 ||
      studentGrade > 100
    ) {
      if (!validName.test(studentName)) invalid.push("First Name");
      if (!validName.test(studentLastName)) invalid.push("Last Name");
      if (!validStudentID.test(studentID)) invalid.push("Student ID");
      if (!validSection.test(studentSection)) invalid.push("Section");
      if (
        studentGrade < 0 ||
        studentGrade > 100 ||
        !validstudentGrade.test(studentGrade)
      )
        invalid.push("Student Grade");
      alert(`Invalid Input ${invalid}`);
      invalid.length = 0;
    } else {
      onSaveStudent((e) => [...e, newStudent]);
      alert("The Student is successfully Registered");
      setName("");
      setLastName("");
      setSection("");
      setYear("");
      setLastName("");
      setGrade("");
      setID("");
    }
  };

  return (
    <div className="registerContainer">
      <p>Register Student</p>
      <div className="container-input">
        {/* ----------- Student ID Input-------------*/}
        <div className="form-group">
          <label htmlFor="studentID">Student ID:</label>
          <input
            id="studentID"
            value={studentID}
            className={
              studentID.trim().length > 0
                ? validStudentID.test(studentID)
                  ? "input-register-student-Accepted"
                  : "input-register-student-invalid"
                : "input-register-student"
            }
            onChange={(e) => setID(e.target.value)}
            placeholder="Student ID"
          />
        </div>
        {/* ----------- Student First Name-------------*/}
        <div className="form-group">
          <label htmlFor="studentName">First Name:</label>
          <input
            id="studentName"
            className={
              studentName.trim().length > 0
                ? validName.test(studentName)
                  ? "input-register-student-Accepted"
                  : "input-register-student-invalid"
                : "input-register-student"
            }
            value={studentName}
            onChange={(e) => setName(e.target.value)}
            placeholder="First Name"
          />
        </div>
        {/* ----------- Student Last Name-------------*/}
        <div className="form-group">
          <label htmlFor="studentLastName">Last Name:</label>
          <input
            id="studentLastName"
            className={
              studentLastName.trim().length > 0
                ? validName.test(studentLastName)
                  ? "input-register-student-Accepted"
                  : "input-register-student-invalid"
                : "input-register-student"
            }
            value={studentLastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
          />
        </div>
        {/* ----------- Student Section-------------*/}
        <div className="form-group">
          <label htmlFor="studentSection">Course and Section: </label>
          <input
            id="studentSection"
            className={
              studentSection.trim().length > 0
                ? validSection.test(studentSection)
                  ? "input-register-student-Accepted"
                  : "input-register-student-invalid"
                : "input-register-student"
            }
            value={studentSection}
            onChange={(e) => setSection(e.target.value.toUpperCase())}
            placeholder="Course and Section (E.g. BSIT-A)"
          />
        </div>
        {/* ----------- Student Year Level -------------*/}
        <div className="form-group">
          <label htmlFor="studentYear">Year Level:</label>
          <select
            id="studentYear"
            className={
              studentYear.length > 0
                ? validSelectYear.test(studentYear)
                  ? "input-register-student-Accepted"
                  : "input-register-student-invalid"
                : "input-register-student"
            }
            onChange={(e) => setYear(e.target.value)}
            placeholder="Year Level"
          >
            <option disabled={studentYear !== ""}>SELECT LEVEL</option>
            <option value="1ST YEAR">1ST YEAR</option>
            <option value="2ND YEAR">2ND YEAR</option>
            <option value="3RD YEAR">3RD YEAR</option>
            <option value="4TH YEAR">4TH YEAR</option>
          </select>
        </div>
        {/* ----------- Student Score Grade-------------*/}
        <div className="form-group">
          <label htmlFor="studentGrade">Score Grade:</label>
          <input
            id="studentGrade"
            className={
              studentGrade.trim().length > 0
                ? validstudentGrade.test(studentGrade) &&
                  studentGrade > 0 &&
                  studentGrade < 100
                  ? "input-register-student-Accepted"
                  : "input-register-student-invalid"
                : "input-register-student"
            }
            value={studentGrade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="Score Grade"
          />
        </div>

        {/* ----------- Register Button-------------*/}
        <button onClick={Register} className="btn-register">
          Register
        </button>
      </div>
    </div>
  );
};

export default SaveStudent;
