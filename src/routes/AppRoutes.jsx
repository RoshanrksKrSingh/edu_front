// src/routes/AppRoutes.jsx

import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import MainLayout from "../layouts/MainLayout";

import HomePage from "../pages/Home/HomePage";
import Contact from "../pages/Contact";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";
import NotFound from "../pages/NotFound";

// Student Pages
import Dashboard from "../pages/Dashboard";
import LiveCourses from "../pages/Courses/LiveCourses";
import RecordedCourses from "../pages/Courses/RecordedCourses";
import LiveClasses from "../pages/Classes/LiveClasses";
import DoubtForum from "../pages/Doubts/DoubtForum";
import TestPage from "../pages/Tests/TestPage";
import NotesPage from "../pages/Notes/NotesPage";
import HelpSupport from "../pages/Support/HelpSupport";
import MyProfile from "../pages/Profile/MyProfile";

// Teacher Pages
import TeacherDashboard from "../pages/Teachers/TeacherDashboard";

// Admin Pages
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ManageCourses from "../pages/Admin/ManageCourses";  // <-- Import ManageCourses

import { AuthContext } from "../context/AuthContext";

// Role-protected route component
const ProtectedRoute = ({ children, roles }) => {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(user.role)) return <Navigate to="/login" replace />;

  return children;
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<RecordedCourses />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<MainLayout />}>
          {/* Admin Dashboard */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Manage Courses Route */}
          <Route
            path="/admin/courses"
            element={
              <ProtectedRoute roles={["admin"]}>
                <ManageCourses />
              </ProtectedRoute>
            }
          />

          {/* Teacher Dashboard */}
          <Route
            path="/teacher/dashboard"
            element={
              <ProtectedRoute roles={["teacher"]}>
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />

          {/* Student / User Routes with nested routing */}
          <Route
            path="/app/*"
            element={
              <ProtectedRoute roles={["student"]}>
                <Outlet />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="live-courses" element={<LiveCourses />} />
            <Route path="recorded-courses" element={<RecordedCourses />} />
            <Route path="live-classes" element={<LiveClasses />} />
            <Route path="doubts" element={<DoubtForum />} />
            <Route path="test" element={<TestPage />} />
            <Route path="notes" element={<NotesPage />} />
            <Route path="support" element={<HelpSupport />} />
            <Route path="profile" element={<MyProfile />} />
          </Route>
        </Route>

        {/* Catch-all Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
