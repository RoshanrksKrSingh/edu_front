import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleMyCourses = () => navigate("/teacher/my-courses");
  const handleStudentList = () => navigate("/teacher/students");
  const handleProfile = () => navigate("/teacher/profile");
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Hello, {user?.name || "Teacher"}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Role: {user?.role?.toUpperCase() || "TEACHER"}
      </Typography>

      <Divider sx={{ my: 3 }} />

      <Grid container spacing={3}>
        {/* My Courses */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
              transition: "0.2s",
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                My Courses
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage lessons, upload materials, and track progress.
              </Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleMyCourses}
              >
                Open
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Students */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
              transition: "0.2s",
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                My Students
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View enrolled students and their progress.
              </Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleStudentList}
              >
                Open
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Profile */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
              transition: "0.2s",
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Profile
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Edit your personal info and update password.
              </Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleProfile}
              >
                Open
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      <Button
        variant="outlined"
        color="error"
        onClick={handleLogout}
        sx={{ mt: 2 }}
      >
        Logout
      </Button>
    </Box>
  );
};

export default TeacherDashboard;
