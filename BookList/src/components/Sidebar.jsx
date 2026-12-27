import React from 'react'

import ImportContactsIcon from '@mui/icons-material/ImportContacts';
import OutlinedFlagIcon from '@mui/icons-material/OutlinedFlag';
import StackedLineChartIcon from '@mui/icons-material/StackedLineChart';
import SearchIcon from '@mui/icons-material/Search';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import LogoutIcon from '@mui/icons-material/Logout';

const mainLinks = [
    {to : "/",     label:"My books", icon:ImportContactsIcon},
    {to: "/goals", label: "Goals", icon:OutlinedFlagIcon},
    {to: "/statistics", label: "Statistics", icon:StackedLineChartIcon},
    {to :"/search", label:"Search", icon:SearchIcon}     
]

function Sidebar() {
  return (
    <div>
      {mainLinks.map((link) => {
        const Icon = link.icon;

        return (
          <div key={link.to}>
            <Icon />
            <span>{link.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default Sidebar
