import "./Style/student.css";
import { useState } from "react";

const DisplayStudent = ({ registeredStudent }) => {
  const [searchStudent, setStudentSearch] = useState("");
  const clearSearch = () => {
    setStudentSearch("");
  };

  const filteredStudent =
    searchStudent.trim() === ""
      ? []
      : registeredStudent.filter(
          (student) =>
            student.name?.toLowerCase().includes(searchStudent.toLowerCase()) ||
            student.lastname
              ?.toLowerCase()
              .includes(searchStudent.toLowerCase()) ||
            student.section
              ?.toLowerCase()
              .includes(searchStudent.toLowerCase()) ||
            student.year?.toLowerCase().includes(searchStudent.toLowerCase()) ||
            student.ID?.includes(searchStudent) ||
            student.grade?.toLowerCase().includes(searchStudent.toLowerCase())
        );

  return (
    <div className="DisplayStudentContainer">
      <div className="Search-Section-Container">
        <div className="Searchbar-Container">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input
            placeholder="Search"
            className="Search-bar"
            value={searchStudent}
            onChange={(e) => setStudentSearch(e.target.value)}
          ></input>
          <button className="Clear-student-btn" onClick={clearSearch}>
            Clear
          </button>
        </div>

        <div className="Search-summary">
          <p>Filtered Student: {filteredStudent.length}</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Student Id</th>
            <th>Full Name</th>
            <th>Section and Year Level</th>
            <th>Score Grade</th>
          </tr>
        </thead>
        <tbody>
          {searchStudent.length > 0 ? (
            filteredStudent.length > 0 ? (
              filteredStudent.map((student, index) => (
                <tr key={index}>
                  <td>{student.ID}</td>
                  <td>
                    {student.name}, {student.lastname}
                  </td>
                  <td>
                    {student.section} / {student.year}
                  </td>
                  <td>{student.grade}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="no-student-display">
                  No Student Found
                </td>
              </tr>
            )
          ) : registeredStudent.length > 0 ? (
            registeredStudent.map((student, index) => (
              <tr key={index}>
                <td>{student.ID}</td>
                <td>
                  {student.name}, {student.lastname}
                </td>
                <td>
                  {student.section} / {student.year}
                </td>
                <td>{student.grade}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-student-display">
                No Student Registered
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default DisplayStudent;
