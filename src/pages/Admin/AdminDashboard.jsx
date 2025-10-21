import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Divider,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { getCourses } from "../../api/fakeApi"; // 🔥 Import fake API

const AdminDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleManageTeachers = () => navigate("/admin/teachers");
  const handleManageStudents = () => navigate("/admin/students");
  const handleManageCourses = () => navigate("/admin/courses");
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // 🔥 Load fake courses on mount
  useEffect(() => {
    getCourses().then((data) => {
      setCourses(data);
      setLoading(false);
    });
  }, []);

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Welcome, {user?.name || "Admin"}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Role: {user?.role?.toUpperCase() || "ADMIN"}
      </Typography>

      <Divider sx={{ my: 3 }} />

      <Grid container spacing={3}>
        {/* Manage Teachers */}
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
                Manage Teachers
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add, update, or remove teacher accounts.
              </Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleManageTeachers}
              >
                Open
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Manage Students */}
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
                Manage Students
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View, enroll, or remove students.
              </Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleManageStudents}
              >
                Open
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Manage Courses */}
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
                Manage Courses
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Create or edit all platform courses.
              </Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleManageCourses}
              >
                Open
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 🔥 Example section: Display loaded mock courses */}
      <Box mt={6}>
        <Typography variant="h6" gutterBottom>
          Courses Overview (Mock Data)
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          <List dense>
            {courses.map((course) => (
              <ListItem
                key={course.id}
                sx={{
                  backgroundColor: "background.paper",
                  borderRadius: 2,
                  mb: 1,
                  boxShadow: 1,
                }}
              >
                <ListItemText
                  primary={course.title}
                  secondary={`Teacher: ${course.teacher}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Box>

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

export default AdminDashboard;
