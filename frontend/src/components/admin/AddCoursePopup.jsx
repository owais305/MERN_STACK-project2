import { useState } from "react";

import style from "../../style/admin/AddCoursePopup.module.css";
import { createCourse } from "../../apis/api";

function AddCoursePopup({ handleAddCoursePopup }) {
  const [courseData, setCourseData] = useState({
    courseName: "",
    duration: "",
    fees: "",
  });

  const handleChange = (e) => {
    setCourseData({
      ...courseData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      
      const data = await createCourse(courseData);
      alert("Course Added Successfully");

      setCourseData({
        courseName: "",
        duration: "",
        fees: "",
      });

      handleAddCoursePopup(false);
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  };

  return (
    <div className={style.popupOverlay}>
      <div className={style.popupBox}>
        <div className={style.popupHeader}>
          <h2>Add Course</h2>

          <button
            className={style.closeBtn}
            onClick={() => handleAddCoursePopup(false)}
          >
            ✖
          </button>
        </div>

        <form onSubmit={handleSubmit} className={style.courseForm}>
          {/* Course Name */}
          <input
            type="text"
            name="courseName"
            placeholder="Course Name"
            value={courseData.courseName}
            onChange={handleChange}
            required
          />

          {/* Duration */}
          <input
            type="text"
            name="duration"
            placeholder="Course Duration"
            value={courseData.duration}
            onChange={handleChange}
          />

          {/* Fees */}
          <input
            type="number"
            name="fees"
            placeholder="Course Fees 10,000"
            value={courseData.fees}
            onChange={handleChange}
            required
          />

          <button type="submit" className={style.submitBtn}>
            Save Course
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCoursePopup;
