import React, { useContext } from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaVideo,
  FaChalkboardTeacher,
  FaQuestionCircle,
  FaPenFancy,
  FaFileAlt,
  FaHeadset,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import Footer from "./Footer";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";

const drawerWidth = 256; // approx 64 Tailwind width

const Sidebar = ({ variant = "permanent", open = true, onClose }) => {
  const { user, logout } = useContext(AuthContext);
  const { muiTheme } = useContext(ThemeContext);

  const role = user?.role || "student";

  const menus = {
    admin: [
      { text: "Dashboard", to: "/admin/dashboard", icon: <FaHome /> },
      { text: "Manage Teachers", to: "/admin/teachers", icon: <FaChalkboardTeacher /> },
      { text: "Manage Students", to: "/admin/students", icon: <FaUser /> },
      { text: "Courses", to: "/admin/courses", icon: <FaFileAlt /> },
      { text: "Reports", to: "/admin/reports", icon: <FaPenFancy /> },
      { text: "Settings", to: "/admin/settings", icon: <FaQuestionCircle /> },
    ],
    teacher: [
      { text: "Dashboard", to: "/teacher/dashboard", icon: <FaHome /> },
      { text: "My Classes", to: "/teacher/classes", icon: <FaChalkboardTeacher /> },
      { text: "Assignments", to: "/teacher/assignments", icon: <FaPenFancy /> },
      { text: "Reports", to: "/teacher/reports", icon: <FaFileAlt /> },
      { text: "Profile", to: "/teacher/profile", icon: <FaUser /> },
    ],
    student: [
      { text: "Home", to: "/app/dashboard", icon: <FaHome /> },
      { text: "Live Courses", to: "/app/live-courses", icon: <FaVideo /> },
      { text: "Recorded Courses", to: "/app/recorded-courses", icon: <FaVideo /> },
      { text: "Live Classes", to: "/app/live-classes", icon: <FaChalkboardTeacher /> },
      { text: "Doubts", to: "/app/doubts", icon: <FaQuestionCircle /> },
      { text: "Test", to: "/app/test", icon: <FaPenFancy /> },
      { text: "Notes", to: "/app/notes", icon: <FaFileAlt /> },
      { text: "Help & Support", to: "/app/support", icon: <FaHeadset /> },
      { text: "Profile", to: "/app/profile", icon: <FaUser /> },
    ],
  };

  const currentMenu = menus[role];

  // Theme colors
  const bgColor = muiTheme.palette.background.paper;
  const textPrimary = muiTheme.palette.text.primary;
  const textSecondary = muiTheme.palette.text.secondary || muiTheme.palette.text.primary;
  const hoverBg = muiTheme.palette.mode === "dark" ? "#0b1a2a" : "#f3f4f6";
  const blueMain = muiTheme.palette.primary.main;
  const blueContrastText = muiTheme.palette.primary.contrastText;
  const redMain = "#ef4444";

  const iconSize = 20;

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: bgColor,
          color: textPrimary,
          padding: 2,
          transition: "all 0.3s",
        },
      }}
    >
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          pr: 1,
          overflowY: "auto",
          '&::-webkit-scrollbar': {
            width: '5px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#2563EB',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: '#2563EB',
          },
        }}
      >
        {/* Logo */}
        <Box sx={{ mb: 4, display: "flex", alignItems: "center", gap: 1 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 1,
              fontWeight: "bold",
              fontSize: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              userSelect: "none",
              background: `linear-gradient(to bottom right, ${blueMain}, ${muiTheme.palette.secondary.main})`,
              color: blueContrastText,
            }}
          >
            E
          </Box>
          <Box
            component="span"
            sx={{ fontSize: 28, fontWeight: "semibold", color: blueMain }}
          >
            EduWeb
          </Box>
        </Box>

        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ fontSize: 18, fontWeight: "semibold", color: blueMain }}>
            {role === "admin"
              ? "Admin Panel"
              : role === "teacher"
              ? "Teacher Panel"
              : ""}
          </Box>
          <Box sx={{ fontSize: 14, color: textSecondary }}>
            {role === "admin"
              ? "Full Access"
              : role === "teacher"
              ? "Limited Access"
              : ""}
          </Box>
        </Box>

        {/* Menu Items */}
        <Box component="nav" sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1.5 }}>
          {currentMenu.map((m) => (
            <Link
              key={m.text}
              to={m.to}
              className="w-full flex rounded-lg text-sm font-medium transition-shadow"
              style={{
                color: textPrimary,
                boxShadow: "0 1px 3px rgb(0 0 0 / 0.1)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = hoverBg;
                e.currentTarget.style.boxShadow = `0 4px 8px ${blueMain}66`;
                e.currentTarget.style.borderColor = blueMain;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.boxShadow = "0 1px 3px rgb(0 0 0 / 0.1)";
                e.currentTarget.style.borderColor = "transparent";
              }}
              onClick={onClose}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  px: 2,
                  py: 1.5,
                  width: "100%",
                }}
              >
                <Box sx={{ color: blueMain, fontSize: iconSize }}>{m.icon}</Box>
                <Box>{m.text}</Box>
              </Box>
            </Link>
          ))}

          {/* Logout Button */}
          <button
            onClick={() => {
              logout();
              window.location.href = "/login";
            }}
            className="mt-6 w-full flex items-center gap-3 text-left px-4 py-3 rounded-lg font-medium transition-shadow"
            style={{
              color: redMain,
              boxShadow: "0 1px 3px rgb(0 0 0 / 0.1)",
              border: `1px solid transparent`,
              backgroundColor: "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = hoverBg;
              e.currentTarget.style.boxShadow = `0 4px 8px ${redMain}66`;
              e.currentTarget.style.borderColor = redMain;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.boxShadow = "0 1px 3px rgb(0 0 0 / 0.1)";
              e.currentTarget.style.borderColor = "transparent";
            }}
          >
            <FaSignOutAlt style={{ fontSize: iconSize }} />
            Logout
          </button>
        </Box>
        <Footer />
      </Box>
    </Drawer>
  );
};

export default Sidebar;
