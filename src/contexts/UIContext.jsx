import React, { createContext, useContext, useState, useEffect } from "react";

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [dark, setDark] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("dark");
    if (saved) setDark(JSON.parse(saved));
  }, []);

  const toggleTheme = () => {
    setDark(d => {
      localStorage.setItem("dark", JSON.stringify(!d));
      return !d;
    });
  };

  const toggleCollapsed = () => setCollapsed(c => !c);

  return (
    <UIContext.Provider value={{ dark, toggleTheme, collapsed, toggleCollapsed }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);