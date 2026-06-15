import { useRef, useState } from "react";

import style from "../../style/admin/AdminDashboard.module.css";
import { PiStudent } from "react-icons/pi";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { IoBookSharp } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";
import RecentStu from "../../components/admin/RecentStu";
import CourseComplate from "../../components/teacher/CourseComplate";

function DasoboardContent({
  teacherData = [],
  studentData = [],
  courses = [],
}) {
  const [open, setOpen] = useState(false);

  const [activePage, setActivePage] = useState("dashboard");

  const inputRef = useRef(null);

  const openSearchBar = () => {
    setOpen(!open);

    setTimeout(() => {
      inputRef.current.focus();
    }, 0);
  };

  return (
    <div className={style.container}>
      <div className={style.rightSide}>
        <div className={style.content}>
          {activePage === "dashboard" && (
            <>
              <div className={style.textInr4}>
                <div className={style.box}>
                  <p>
                    <PiStudent /> total students
                  </p>

                  <p>{studentData.length}</p>

                  <p>+{studentData.length} this day</p>
                </div>

                <div className={style.box}>
                  <p>
                    <LiaChalkboardTeacherSolid />
                    total teachers
                  </p>

                  <p>{teacherData.length}</p>
                </div>

                <div className={style.box}>
                  <p>
                    <IoBookSharp /> total courses
                  </p>

                  <p>{courses.length}</p>
                </div>

                <div className={style.box}>
                  <p>
                    <IoMdTime /> total review
                  </p>

                  <p>1,204</p>

                  <p>+20 this month</p>
                </div>
              </div>

              <div className={style.recentActivity}>
                <div className={style.recentStudent}>
                  <div className={style.recentInr}>
                    <p>recent student</p>

                    <p>view all</p>
                  </div>

                  <div className={style.students}>
                    {studentData.map((student) => (
                      <RecentStu
                        key={student._id}
                        studentName={student.studentName}
                        email={student.email}
                        phoneNumber={student.phone}
                        grId={student.rollNumber}
                        course={student.course?.courseName}
                      />
                    ))}
                  </div>
                </div>

                <div className={style.CourseCompletion}>
                  <div className={style.recentInr}>
                    <p>Top course completion</p>

                    <p>view all</p>
                  </div>

                  <div className={style.students}>
                    <CourseComplate courseName={"React.js"} progress={50} />
                    <CourseComplate courseName={"Node.js"} progress={70} />
                    <CourseComplate courseName={"HTML"} progress={90} />
                    <CourseComplate courseName={"CSS"} progress={80} />
                  </div>
                </div>
              </div>
            </>
          )}

          {activePage === "teachers" && <Teachers />}
        </div>
      </div>
    </div>
  );
}

export default DasoboardContent;
