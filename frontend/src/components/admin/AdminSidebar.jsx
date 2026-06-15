import style from "../../style/admin/AdminSidebar.module.css";

import { MdOutlineDashboard } from "react-icons/md";
import { IoHomeOutline } from "react-icons/io5";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { PiStudent } from "react-icons/pi";
import { IoBookSharp } from "react-icons/io5";
import { GrAnalytics } from "react-icons/gr";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { GiNotebook } from "react-icons/gi";
import { IoMdLogOut } from "react-icons/io";

import Cookies from "js-cookie";

function AdminSidebar({ activePage, setActivePage }) {
  const logOutUser = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      Cookies.remove("token");
      window.location.href = "/";
    }
  };

  return (
    <div className={style.sidebar}>
      <div className={style.top}>
        <h2>
          <MdOutlineDashboard /> Admin
        </h2>

        <p>Learning Management</p>
      </div>

      <div className={style.middle}>
        <h4>MAIN</h4>

        <p
          className={activePage === "dashboard" ? style.active : ""}
          onClick={() => setActivePage("dashboard")}
        >
          <IoHomeOutline /> Dashboard
        </p>

        <p
          className={activePage === "teachers" ? style.active : ""}
          onClick={() => setActivePage("teachers")}
        >
          <LiaChalkboardTeacherSolid /> Teachers
        </p>

        <p
          className={activePage === "students" ? style.active : ""}
          onClick={() => setActivePage("students")}
        >
          <PiStudent /> Students
        </p>

        <p
          className={activePage === "Courses" ? style.active : ""}
          onClick={() => setActivePage("Courses")}
        >
          <IoBookSharp /> Courses
        </p>

        <p
          className={activePage === "UpdateContent" ? style.active : ""}
          onClick={() => setActivePage("UpdateContent")}
        >
          <GrAnalytics /> update
        </p>

        <h4>MANAGE</h4>

        <p>
          <GiNotebook /> Reports
        </p>

        <p>
          <IoIosNotificationsOutline />
          Notifications
        </p>

        <p>
          <IoSettingsOutline /> Settings
        </p>
      </div>

      <div className={style.bottom}>
        <div className={style.profile}>
          <div className={style.rounded}>AD</div>

          <h3>Admin</h3>
        </div>

        <IoMdLogOut
          size={"28px"}
          onClick={logOutUser}
          className={style.logout}
        />
      </div>
    </div>
  );
}

export default AdminSidebar;
