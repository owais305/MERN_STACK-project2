import style from "../../style/admin/AdminHeader.module.css";

import { FaSearch } from "react-icons/fa";
import { IoIosNotifications } from "react-icons/io";

import SearchBtn from "../common/SearchBtn";

function AdminHeader({ open, openSearchBar, inputRef }) {
  return (
    <div className={style.header}>
      <div>
        <h2>Dashboard</h2>

        <p>Sunday, 17 May 2026</p>
      </div>

      {open ? <SearchBtn inputRef={inputRef} /> : null}

      <div className={style.icons}>
        <span className={style.icon} onClick={openSearchBar}>
          <FaSearch />
        </span>

        <span className={style.icon}>
          <IoIosNotifications />
        </span>

        <span className={style.rounded}>AD</span>
      </div>
    </div>
  );
}

export default AdminHeader;
