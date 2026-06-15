import React from "react";

import style from "../../style/admin/StudentCard.module.css";

function StudentCard({
  studentName,
  email,
  phoneNumber,
  grId,
  course,
}) {
  return (
    <div className={style.container}>
      {/* Left */}
      <div className={style.left}>
        <div className={style.rounded}>
          {studentName.slice(0, 1).toUpperCase()}
        </div>

        <div className={style.info}>
          <h3>{studentName}</h3>

          <p>{email}</p>
        </div>
      </div>

      {/* Middle */}
      <div className={style.middle}>
        <p>{phoneNumber}</p>

        <span>GR ID: {grId}</span>
      </div>

      {/* Right */}
      <div className={style.right}>
        {course}
      </div>
    </div>
  );
}

export default StudentCard;