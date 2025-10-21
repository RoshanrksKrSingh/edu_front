import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { ThemeContext } from "../context/ThemeContext"; // Assuming this is available

const MainLayout = () => {
  const { muiTheme } = useContext(ThemeContext); // get theme

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside
        className="w-64 sticky top-0 h-screen overflow-y-auto overflow-x-hidden"
        style={{
          backgroundColor: muiTheme.palette.background.paper,
          color: muiTheme.palette.text.primary,
          transition: "background-color 0.3s ease, color 0.3s ease",
        }}
      >
        <Sidebar />
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="p-6 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
