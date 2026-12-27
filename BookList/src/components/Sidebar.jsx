
import React from "react";
import { NavLink } from "react-router-dom";

import ImportContactsIcon from "@mui/icons-material/ImportContacts";
import OutlinedFlagIcon from "@mui/icons-material/OutlinedFlag";
import StackedLineChartIcon from "@mui/icons-material/StackedLineChart";
import SearchIcon from "@mui/icons-material/Search";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";

const mainLinks = [
  { to: "/", label: "My books", icon: ImportContactsIcon },
  { to: "/goals", label: "Goals", icon: OutlinedFlagIcon },
  { to: "/statistics", label: "Statistics", icon: StackedLineChartIcon },
  { to: "/search", label: "Search", icon: SearchIcon },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-40 flex-col border-r border-gray-100 bg-white px-4 py-8">

      {/* Logo */}
      <h1 className="mb-16 text-center font-serif text-3xl font-bold leading-tight">
        book
        <br />
        project
      </h1>

      {/* Main Links */}
      <nav className="flex flex-col gap-4">
        {mainLinks.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-all
                ${
                  isActive
                    ? "font-bold text-black"
                    : "text-gray-600 hover:bg-gray-50 hover:text-black"
                }`
              }
            >
              <Icon fontSize="small" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Links */}
      <div className="mt-auto flex flex-col gap-4">
        <button className="flex items-center gap-3 px-2 text-sm text-gray-700 hover:text-black">
          <SettingsIcon fontSize="small" />
          Settings
        </button>

        <button className="flex items-center gap-3 px-2 text-sm text-gray-700 hover:text-black">
          <LogoutIcon fontSize="small" />
          Log out
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
