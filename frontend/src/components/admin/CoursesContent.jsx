import { useState } from "react";

import style from "../../style/admin/CoursesContent.module.css";

import AddCoursePopup from "./AddCoursePopup";
import CourseCard from "./CourseCard";

function CoursesContent({ courses = [], studentData = [] }) {
  const [open, setOpen] = useState(false);

  const handleAddCoursePopup = () => {
    setOpen(!open);
  };

  return (
    <div className={style.container}>
      {/* Stats */}
      <div className={style.statsCards}>
        <div className={style.statCard}>
          <p>Total Courses</p>

          <h2>{courses.length}</h2>
        </div>

        <div className={style.statCard}>
          <p>Frontend Courses</p>

          <h2>
            {
              courses.filter((course) =>
                course.courseName?.toLowerCase().includes("frontend"),
              ).length
            }
          </h2>
        </div>

        <div className={style.statCard}>
          <p>Backend Courses</p>

          <h2>
            {
              courses.filter((course) =>
                course.courseName?.toLowerCase().includes("backend"),
              ).length
            }
          </h2>
        </div>
      </div>

      {/* Courses Section */}
      <div className={style.courseSection}>
        <div className={style.sectionHeader}>
          <h2>All Courses</h2>

          <button className={style.addCourseBtn} onClick={handleAddCoursePopup}>
            + Add Course
          </button>
        </div>

        {/* DYNAMIC COURSES */}
        <div className={style.courseList}>
          {courses.map((course) => {
            const totalStudents = studentData.filter(
              (student) => student.course?._id === course._id,
            ).length;

            return (
              <CourseCard
                key={course._id}
                courseName={course.courseName}
                category={course.duration}
                fees={course.fees}
                totalStudents={totalStudents}
              />
            );
          })}
        </div>
      </div>

      {open && <AddCoursePopup handleAddCoursePopup={setOpen} />}
    </div>
  );
}

export default CoursesContent;
