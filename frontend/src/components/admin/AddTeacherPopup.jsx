import { useState } from "react";
import style from "../../style/admin/AddTeachers.module.css";
import { addTeacher } from "../../apis/api";

function AddTeacherPopup({ handleAddTeacherPopUp, getTeachersData }) {
  const [teacherData, setTeacherData] = useState({
    name: "",
    subject: "",
    experience: "",
  });

  const handleChange = (e) => {
    setTeacherData({
      ...teacherData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await addTeacher(teacherData);
      await getTeachersData();
      alert("Teacher Added Successfully");
      setTeacherData({
        name: "",
        subject: "",
        experience: "",
      });
      handleAddTeacherPopUp(false);
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  };

  return (
    <div className={style.popupOverlay}>
      <div className={style.popupBox}>
        <div className={style.popupHeader}>
          <h2>Add Teacher</h2>

          <button
            className={style.closeBtn}
            onClick={() => handleAddTeacherPopUp(false)}
          >
            ✖
          </button>
        </div>

        <form onSubmit={handleSubmit} className={style.teacherForm}>
          <input
            type="text"
            name="name"
            placeholder="Teacher Name"
            value={teacherData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={teacherData.subject}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="experience"
            placeholder="Experience"
            value={teacherData.experience}
            onChange={handleChange}
          />

          <button type="submit" className={style.submitBtn}>
            Save Teacher
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTeacherPopup;
