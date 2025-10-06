import React from "react";
import { NavLink } from "react-router-dom";

const DasboardNav = () => {
  return (
    <nav className="navbar">
      <ul>
        <li>
          {" "}
          <NavLink
            className={({ isActive }) =>
              isActive ? "badge badge-primary" : "badge"
            }
            to="profile"
          >
            Profile
          </NavLink>{" "}
        </li>
        <li>
          {" "}
          <NavLink
            className={({ isActive }) =>
              isActive ? "badge badge-primary" : "badge"
            }
            to="setting"
          >
            Setting
          </NavLink>{" "}
        </li>
      </ul>
    </nav>
  );
};

export default DasboardNav;
