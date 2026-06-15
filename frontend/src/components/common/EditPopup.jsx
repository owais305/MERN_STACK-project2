import style from "../../style/common/EditPopup.module.css";

function EditPopup({ openEditBtn, type }) {
  return (
    <div className={style.popupOverlay}>
      <div className={style.popupBox}>

        <div className={style.popupHeader}>
          <h2>Edit Details</h2>

          <button
            className={style.closeBtn}
            onClick={() => openEditBtn(false)}
          >
            ✖
          </button>
        </div>

        <div className={style.form}>

          {/* STUDENT */}
          {type === "student" && (
            <>
              <input type="text" placeholder="Student Name" required />
              <input type="email" placeholder="Email" required />
              <input type="text" placeholder="Phone Number" required />
              <input type="text" placeholder="Roll Number" required />
              <input type="text" placeholder="Course Name" required />
            </>
          )}

          {/* TEACHER */}
          {type === "teacher" && (
            <>
              <input type="text" placeholder="Teacher Name" required />
              <input type="text" placeholder="Subject" required />
              <input type="text" placeholder="Experience" required />
            </>
          )}

          {/* COURSE */}
          {type === "course" && (
            <>
              <input type="text" placeholder="Course Name" required />
              <input type="text" placeholder="Duration" required />
              <input type="text" placeholder="Fees" required />
            </>
          )}

          <div className={style.actions}>
            <button className={style.saveBtn}>
              Save Changes
            </button>

            <button className={style.deleteBtn}>
              Delete
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EditPopup;