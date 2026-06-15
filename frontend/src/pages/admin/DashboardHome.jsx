import { useEffect, useRef, useState } from "react";
import style from "../../style/admin/Admin.module.css";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import DasoboardContent from "../../components/admin/DasoboardContent";
import TeachersContent from "../../components/admin/TeachersContent";
import StudentContent from "../../components/admin/StudentContent";
import CoursesContent from "../../components/admin/CoursesContent";

import { getTeacherData, getCourses, getStudent } from "../../apis/api";
import UpdateContent from "./UpdateContent";

function DashboardHome() {
  const [open, setOpen] = useState(false);
  const [teacherData, setTeacherData] = useState([]);
  const [studentData, setStudentData] = useState([]);
  const [courses, setCourses] = useState([]);
  const [activePage, setActivePage] = useState("dashboard");

  const inputRef = useRef(null);

  const openSearchBar = () => {
    setOpen(!open);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };
  // getStudent
  // ---------------- STUDENTS ----------------
  const getStudents = async () => {
    try {
      const data = await getStudent();
      setStudentData(data.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  // ---------------- TEACHERS ----------------
  const getTeachersData = async () => {
    try {
      const data = await getTeacherData();
      setTeacherData(data.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  // ---------------- COURSES ----------------
  const getCoursesData = async () => {
    try {
      const res = await getCourses();
      setCourses(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getTeachersData();
    getCoursesData();
    getStudents();
  }, []);

  return (
    <div className={style.container}>
      <AdminSidebar activePage={activePage} setActivePage={setActivePage} />

      <div className={style.rightSide}>
        <AdminHeader
          open={open}
          openSearchBar={openSearchBar}
          inputRef={inputRef}
        />

        <div className={style.content}>
          {activePage === "dashboard" && (
            <DasoboardContent
              teacherData={teacherData}
              studentData={studentData}
              courses={courses}
            />
          )}

          {activePage === "teachers" && (
            <TeachersContent
              teacherData={teacherData}
              getTeachersData={getTeachersData}
            />
          )}

          {activePage === "students" && (
            <StudentContent
              courses={courses}
              studentData={studentData}
              getCoursesData={getCoursesData}
              getStudentsData={getStudents}
            />
          )}

          {activePage === "Courses" && (
            <CoursesContent courses={courses} studentData={studentData} />
          )}
          {activePage === "UpdateContent" && (
            <UpdateContent
              studentData={studentData}
              courses={courses}
              teacherData={teacherData}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;
