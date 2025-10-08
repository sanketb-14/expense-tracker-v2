import { NavLink } from "react-router-dom";
import { User, Settings, ChevronRight, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const DashboardNav = () => {
  const navItems = [
    { to: "", label: "Profile", icon: User },
    { to: "profile", label: "Update Profile", icon: Settings },
  ];

  const {currentUser} = useAuth()

  return (
    <>
      <nav className="lg:hidden bg-base-200 border-b-2 border-primary/20 shadow-lg w-full">
        <div className="p-3">
          <h2 className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3 text-center">
            Dashboard
          </h2>

          <ul className="menu menu-horizontal justify-center gap-2 p-0">
            {navItems.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end
                  className={({ isActive }) =>
                    `flex  items-center gap-1 px-6 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-primary-content font-semibold shadow-md"
                        : "hover:bg-base-300 text-base-content"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`w-5 h-5 transition-transform duration-200 ${
                          isActive ? "scale-110" : ""
                        }`}
                      />
                      <span className="text-xs">{label}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-all duration-200 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Desktop Vertical Sidebar */}
      <nav className="hidden lg:flex flex-col bg-base-200 border-r-2 border-primary/20 h-screen w-64 shadow-lg">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-primary/20">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Dashboard
          </h2>
          <p className="text-xs text-base-content/60 mt-1">
            Manage your account
          </p>
        </div>

        {/* Navigation Menu */}
        <ul className="menu p-4 gap-2 flex-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? "bg-primary text-primary-content font-semibold shadow-md"
                      : "hover:bg-base-300 text-base-content"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-5 h-5 transition-transform duration-200 ${
                        isActive ? "scale-110" : "group-hover:scale-105"
                      }`}
                    />
                    <span className="flex-1">{label}</span>
                    <ChevronRight
                      className={`w-4 h-4 transition-all duration-200 ${
                        isActive
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-primary/20">
          <div className="flex items-center gap-3 px-4 py-3 bg-base-300 rounded-lg">
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content rounded-full w-10">
                <img src={currentUser.photoURL} alt="" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              
              <p className="text-xs text-base-content/60 truncate">
             {currentUser.email}
              </p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default DashboardNav;
