import React from "react";
import { useUI } from "../contexts/UIContext";

export default function Sidebar() {
  const { collapsed, toggleCollapsed, dark, toggleTheme } = useUI();

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${dark ? "dark" : "light"}`}>
      <p onClick={toggleCollapsed} style={{ margin: 10 }}>
        {collapsed ? "☰" : "☰ Sales Deshboard"}
      </p>
      {!collapsed && 
        <ul>
      <li>Sales Overview</li>
      <li>Stores</li>
      <li>Notifications</li>
      <li>Settings</li>
      <li>
          <p onClick={toggleTheme}>
            {dark ? "Light Theme" : "Dark Theme"}
          </p>
      </li>
    </ul>
      }
      
      
    </aside>
  );
}