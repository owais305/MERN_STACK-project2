import { useState } from "react";
import style from "../../style/admin/AddStudentPopup.module.css";

import { createStudent } from "../../apis/api";

function AddStudentPopup({
  handleAddStudentPopup,
  courses = [],
  getStudentsData,
}) {
  const [studentData, setStudentData] = useState({
    studentName: "",
    email: "",
    password: "",
    phone: "",
    rollNumber: "",
    course: "",
    semester: "",
    attendance: "",
  });

  const handleChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createStudent(studentData);
      await getStudentsData();

      alert("Student Added Successfully");

      setStudentData({
        studentName: "",
        email: "",
        password: "",
        phone: "",
        rollNumber: "",
        course: "",
        semester: "",
        attendance: "",
      });

      handleAddStudentPopup(false);
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  };

  return (
    <div className={style.popupOverlay}>
      <div className={style.popupBox}>
        <div className={style.popupHeader}>
          <h2>Add Student</h2>

          <button
            className={style.closeBtn}
            onClick={() => handleAddStudentPopup(false)}
          >
            ✖
          </button>
        </div>

        <form onSubmit={handleSubmit} className={style.studentForm}>
          <input
            name="studentName"
            placeholder="Student Name"
            value={studentData.studentName}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email"
            value={studentData.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            placeholder="Password"
            value={studentData.password}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={studentData.phone}
            onChange={handleChange}
            required
          />

          <input
            name="rollNumber"
            placeholder="Roll Number"
            value={studentData.rollNumber}
            onChange={handleChange}
            required
          />

          {/* COURSE DROPDOWN */}
          <select
            name="course"
            value={studentData.course}
            onChange={handleChange}
            className={style.select}
            required
          >
            <option value="">Select Course</option>

            {(courses || []).map((c) => (
              <option key={c._id} value={c._id}>
                {c.courseName}
              </option>
            ))}
          </select>

          <input
            name="semester"
            placeholder="Semester"
            type="text"
            value={studentData.semester}
            onChange={handleChange}
            required
          />

          <input
            name="attendance"
            placeholder="Attendance"
            type="text"
            value={studentData.attendance}
            onChange={handleChange}
          />

          <button className={style.submitBtn} type="submit">
            Save Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudentPopup;
