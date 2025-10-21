import React, { useContext, useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  CardActions,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { AuthContext } from "../../context/AuthContext";
import {
  fetchCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "../../services/courseService";

export default function ManageCourses() {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "recorded",
    teacherId: "",
  });

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const all = await fetchCourses();
      setCourses(all);
    } catch (err) {
      console.error("Error fetching courses", err);
    } finally {
      setLoading(false);
    }
  };

  const openNew = () => {
    setEditingCourse(null);
    setFormData({
      title: "",
      description: "",
      type: "recorded",
      teacherId: user.role === "teacher" ? user.id : "",
    });
    setDialogOpen(true);
  };

  const openEdit = (course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      type: course.type,
      teacherId: course.teacherId,
    });
    setDialogOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const { title, description, type, teacherId } = formData;
    if (!title.trim()) {
      alert("Title required");
      return;
    }
    try {
      if (editingCourse) {
        await updateCourse(editingCourse.id, { title, description, type, teacherId }, user);
      } else {
        await addCourse({ title, description, type, teacherId }, user);
      }
      setDialogOpen(false);
      load();
    } catch (err) {
      alert("Error saving: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await deleteCourse(id, user);
      load();
    } catch (err) {
      alert("Error deleting: " + err.message);
    }
  };

  const canEdit = (course) => {
    if (user.role === "admin") return true;
    if (user.role === "teacher" && course.teacherId === user.id) return true;
    return false;
  };

  const canAdd = user.role === "admin" || user.role === "teacher";

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Manage Courses
      </Typography>
      {canAdd && (
        <Button variant="contained" onClick={openNew} sx={{ mb: 2 }}>
          Add Course
        </Button>
      )}
      {loading ? (
        <Typography>Loading...</Typography>
      ) : courses.length === 0 ? (
        <Typography>No courses found.</Typography>
      ) : (
        <Grid container spacing={2}>
          {courses.map((course) => (
            <Grid item xs={12} md={6} lg={4} key={course.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{course.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {course.description}
                  </Typography>
                  <Typography variant="caption">
                    Type: {course.type} | Teacher: {course.teacherId}
                  </Typography>
                </CardContent>
                {canEdit(course) && (
                  <CardActions>
                    <Button size="small" onClick={() => openEdit(course)}>
                      Edit
                    </Button>
                    <Button size="small" color="error" onClick={() => handleDelete(course.id)}>
                      Delete
                    </Button>
                  </CardActions>
                )}
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingCourse ? "Edit Course" : "Add Course"}</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <FormControl fullWidth margin="normal">
            <InputLabel>Type</InputLabel>
            <Select name="type" value={formData.type} onChange={handleChange} label="Type">
              <MenuItem value="recorded">Recorded</MenuItem>
              <MenuItem value="live">Live</MenuItem>
            </Select>
          </FormControl>
          {/* If admin, allow setting teacher; if teacher, teacherId fixed */}
          {user.role === "admin" && (
            <TextField
              label="Teacher ID"
              name="teacherId"
              value={formData.teacherId}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editingCourse ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
