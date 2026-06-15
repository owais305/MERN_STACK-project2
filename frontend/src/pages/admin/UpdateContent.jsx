import { useState } from "react";
import style from "../../style/admin/UpdateContent.module.css";
import EditPopup from "../../components/common/EditPopup";

function UpdateContent({ studentData = [], teacherData = [], courses = [] }) {
  const [search, setSearch] = useState("");
  const [editBtn, setEditBtn] = useState(false);
  const [popupType, setPopupType] = useState("");
  const openEditBtn = (type) => {
    setEditBtn(!search);
    setPopupType(type);
  };
  const filteredStudents = studentData.filter(
    (s) =>
      s.studentName.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber?.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredTeachers = teacherData.filter((t) =>
    t.name?.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredCourses = courses.filter((c) =>
    c.courseName?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className={style.container}>
      {/* SEARCH */}
      <div className={style.searchWrapper}>
        <input
          type="text"
          placeholder="Search student, teacher or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={style.searchInput}
        />
      </div>
      {/* TOP SECTION */}
      <div className={style.topSection}>
        {/* STUDENTS */}
        <div className={style.card}>
          <div className={style.cardHeader}>
            <h2>Students</h2>
            <button className={style.addBtn}>+ Add</button>
          </div>

          <div className={style.cardBody}>
            {filteredStudents.length === 0 ? (
              <p className={style.empty}>No Students Found</p>
            ) : (
              filteredStudents.map((student) => (
                <div key={student._id} className={style.item}>
                  <div>
                    <h3>{student.studentName}</h3>
                    <p>{student.course?.courseName}</p>
                  </div>

                  <div className={style.actions}>
                    <button
                      className={style.editBtn}
                      onClick={() => openEditBtn("student")}
                    >
                      Edit
                    </button>
                    <button className={style.deleteBtn}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* TEACHERS */}
        <div className={style.card}>
          <div className={style.cardHeader}>
            <h2>Teachers</h2>
            <button className={style.addBtn}>+ Add</button>
          </div>

          <div className={style.cardBody}>
            {filteredTeachers.length === 0 ? (
              <p className={style.empty}>No Teachers Found</p>
            ) : (
              filteredTeachers.map((teacher) => (
                <div key={teacher._id} className={style.item}>
                  <div>
                    <h3>{teacher.name}</h3>
                    <p>{teacher.subject}</p>
                  </div>

                  <div className={style.actions}>
                    <button
                      className={style.editBtn}
                      o
                      onClick={() => openEditBtn("teacher")}
                    >
                      Edit
                    </button>
                    <button className={style.deleteBtn}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      {/* COURSES */}
      <div className={style.bottomSection}>
        <div className={style.card}>
          <div className={style.cardHeader}>
            <h2>Courses</h2>
            <button className={style.addBtn}>+ Add</button>
          </div>

          <div className={style.cardBody}>
            {filteredCourses.length === 0 ? (
              <p className={style.empty}>No Courses Found</p>
            ) : (
              filteredCourses.map((course) => (
                <div key={course._id} className={style.item}>
                  <div>
                    <h3>{course.courseName}</h3>
                    <p>{course.duration}</p>
                  </div>

                  <div className={style.actions}>
                    <button
                      className={style.editBtn}
                      onClick={() => openEditBtn("course")}
                    >
                      Edit
                    </button>
                    <button className={style.deleteBtn}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      {editBtn && <EditPopup openEditBtn={setEditBtn} type={popupType} />}{" "}
    </div>
  );
}

export default UpdateContent;
