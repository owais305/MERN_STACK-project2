import { useState } from "react";
import style from "../../style/admin/Teacherdashboard.module.css";
import AddTeacherPopup from "./AddTeacherPopup";

function TeachersContent({ teacherData, getTeachersData }) {
  const [open, setOpen] = useState(false);

  const handleAddTeacherPopUp = () => {
    setOpen(!open);
  };

  return (
    <div className={style.container}>
      {/* Top Stats Cards */}
      <div className={style.statsCards}>
        <div className={style.statCard}>
          <p>Total Teachers</p>
          <h2>{teacherData.length}</h2>
        </div>

        <div className={style.statCard}>
          <p>React Teachers</p>
          <h2>
            {
              teacherData.filter((t) =>
                t.subject.toLowerCase().includes("react"),
              ).length
            }
          </h2>
        </div>

        <div className={style.statCard}>
          <p>Node Teachers</p>
          <h2>
            {
              teacherData.filter((t) =>
                t.subject.toLowerCase().includes("node"),
              ).length
            }
          </h2>
        </div>
      </div>

      {/* Teacher List Section */}
      <div className={style.studentSection}>
        <div className={style.sectionHeader}>
          <h2>All Teachers</h2>

          <button
            className={style.addStudentBtn}
            onClick={handleAddTeacherPopUp}
          >
            + Add Teacher
          </button>
        </div>

        <div className={style.studentList}>
          {teacherData.map((teacher) => (
            <div key={teacher._id} className={style.statCard}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <h3>{teacher.name}</h3>
                  <p>{teacher.subject}</p>
                </div>

                <div>{teacher.experience} yrs</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup */}
      {open && (
        <AddTeacherPopup
          handleAddTeacherPopUp={setOpen}
          getTeachersData={getTeachersData}
        />
      )}
    </div>
  );
}

export default TeachersContent;
