import React from "react";
import style from "../../style/admin/RecentStu.module.css";

function RecentStu({ studentName, email, grId, course }) {
  return (
    <div className={style.container}>
      <div className={style.container}>
        <div className={style.rounded}>
          {studentName.slice(0, 1).toUpperCase()}
        </div>
        <div className={style.inr1}>
          <p>{studentName}</p>
          <p>{email}</p>
          <p>{course?.courseName}</p>
        </div>
      </div>
      <div className={style.inr2}>{grId}</div>
    </div>
  );
}

export default RecentStu;
