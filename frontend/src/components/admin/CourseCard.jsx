import React from "react";

import style from "../../style/admin/CourseCard.module.css";

function CourseCard({ courseName, category, totalStudents, fees }) {
  return (
    <div className={style.container}>
      <div className={style.left}>
        <div className={style.rounded}>
          {courseName.slice(0, 1).toUpperCase()}
        </div>
        <div className={style.info}>
          <h3>{courseName}</h3>
          <p>{fees}</p>
        </div>
      </div>
      <div>
        <p>{category}</p>
      </div>

      <div className={style.right}>{totalStudents} Students</div>
    </div>
  );
}

export default CourseCard;
