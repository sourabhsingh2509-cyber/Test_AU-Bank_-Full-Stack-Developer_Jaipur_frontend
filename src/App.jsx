import React from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import { UIProvider, useUI } from "./contexts/UIContext";
import "./styles.css";

function InnerApp() {
  const { dark } = useUI();
  return (
    <div className={dark ? "app dark" : "app light"} style={{ display: "flex" }}>
      <Sidebar />
      <main style={{ flex: 1 }}>
        <Dashboard />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <UIProvider>
      <InnerApp />
    </UIProvider>
  );
}
