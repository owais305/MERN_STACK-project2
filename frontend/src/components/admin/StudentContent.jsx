import { useState } from "react";

import style from "../../style/admin/StudentContent.module.css";

import StudentCard from "./StudentCard";
import AddStudentPopup from "./AddStudentPopup";

function StudentContent({ courses = [], studentData, getStudentsData }) {
  const [open, setOpen] = useState(false);

  const handleAddStudentPopup = () => {
    setOpen(!open);
  };

  return (
    <div className={style.container}>
      {/* Top Cards */}
      <div className={style.statsCards}>
        <div className={style.statCard}>
          <p>Total Students</p>

          <h2>{studentData.length}</h2>
        </div>

        <div className={style.statCard}>
          <p>React Students</p>

          <h2>{studentData.length}</h2>
        </div>

        <div className={style.statCard}>
          <p>Node Students</p>

          <h2>
            {
              studentData.filter((s) =>
                s.course?.courseName.toLowerCase().includes("node"),
              ).length
            }
          </h2>
        </div>
      </div>
      {/* Student List Section */}
      <div className={style.studentSection}>
        <div className={style.sectionHeader}>
          <h2>All Students</h2>

          <button
            className={style.addStudentBtn}
            onClick={handleAddStudentPopup}
          >
            + Add Student
          </button>
        </div>

        <div className={style.studentList}>
          {studentData.map((student) => (
            <StudentCard
              key={student._id}
              studentName={student.studentName}
              email={student.email}
              grId={student.rollNumber}
              course={student.course?.courseName}
              phoneNumber={student.phone}
            />
          ))}
        </div>
      </div>
      {/* Popup */}
      {open && (
        <AddStudentPopup
          handleAddStudentPopup={setOpen}
          getStudentsData={getStudentsData}
          courses={courses}
        />
      )}
    </div>
  );
}

export default StudentContent;
