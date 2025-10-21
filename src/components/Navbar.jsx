import React, { useContext, useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  ListItemText,
  Badge,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import NotificationsIcon from "@mui/icons-material/Notifications";

const Navbar = ({ onMenuClick }) => {
  const { user, logout, isAuthenticated, hasRole } = useContext(AuthContext);
  const { mode, toggleMode, muiTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();

  const isMainLayout =
    location.pathname.startsWith("/app") ||
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/teacher");

  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchorEl, setNotifAnchorEl] = useState(null);

  // Notifications
  const unreadNotifications = 3;

  const open = Boolean(anchorEl);
  const notifOpen = Boolean(notifAnchorEl);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleNotifOpen = (e) => setNotifAnchorEl(e.currentTarget);
  const handleNotifClose = () => setNotifAnchorEl(null);

  const handleProfile = () => {
    handleMenuClose();
    if (hasRole(["admin"])) navigate("/admin/profile");
    else if (hasRole(["teacher"])) navigate("/teacher/profile");
    else navigate("/app/profile");
  };

  const handleDashboard = () => {
    if (hasRole(["admin"])) navigate("/admin/dashboard");
    else if (hasRole(["teacher"])) navigate("/teacher/dashboard");
    else navigate("/app/dashboard");
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate("/login");
  };

  // Detect mobile screen for hamburger
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("sm"));

  return (
    <AppBar position="sticky" color="transparent" elevation={1}>
      <Toolbar className="flex justify-between items-center px-6 relative" sx={{ minHeight: 64 }}>
        {/* LEFT: Hamburger on mobile in main layout */}
        {isMainLayout && isMobile && (
          <IconButton
            color="inherit"
            edge="start"
            onClick={onMenuClick}
            size="large"
            aria-label="open drawer"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Logo (hidden on main layouts) */}
        {!isMainLayout && (
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-2 no-underline">
              <div
                className="w-10 h-10 rounded-md flex items-center justify-center text-white font-bold"
                style={{
                  background: "linear-gradient(45deg, #2196F3 30%, #9C27B0 90%)",
                }}
              >
                E
              </div>
              <Typography variant="h6" color="textPrimary" sx={{ userSelect: "none" }}>
                EduWeb
              </Typography>
            </Link>
          </div>
        )}

        {/* CENTER: Theme toggle for main layout */}
        {isMainLayout && (
          <div className="absolute left-1/2 -translate-x-1/2">
            <Tooltip title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}>
              <IconButton onClick={toggleMode} size="small" color="inherit">
                {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>
          </div>
        )}

        {/* CENTER: Links for public (non-main) */}
        {!isMainLayout && (
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-4">
            <Button component={Link} to="/" size="small">
              Home
            </Button>
            {isAuthenticated() && (
              <Button onClick={handleDashboard} size="small">
                {hasRole(["admin"])
                  ? "Admin"
                  : hasRole(["teacher"])
                  ? "Teacher"
                  : "Dashboard"}
              </Button>
            )}
            <Button component={Link} to="/courses" size="small">
              Courses
            </Button>
            <Button component={Link} to="/contact" size="small">
              Contact
            </Button>
          </div>
        )}

        {/* RIGHT SECTION */}
        <div className="flex items-center space-x-3 ml-auto">
          {!isMainLayout && (
            <Tooltip title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}>
              <IconButton onClick={toggleMode} size="small" color="inherit">
                {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>
          )}

          {/* Notifications for main & authenticated */}
          {isMainLayout && isAuthenticated() && (
            <>
              <Tooltip title="Notifications">
                <IconButton
                  size="small"
                  color="inherit"
                  onClick={handleNotifOpen}
                  aria-controls={notifOpen ? "notif-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={notifOpen ? "true" : undefined}
                >
                  <Badge badgeContent={unreadNotifications} color="error" overlap="circular">
                    <NotificationsIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
              <Menu
                id="notif-menu"
                anchorEl={notifAnchorEl}
                open={notifOpen}
                onClose={handleNotifClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                {unreadNotifications > 0 ? (
                  <>
                    <MenuItem onClick={handleNotifClose}>New message received</MenuItem>
                    <MenuItem onClick={handleNotifClose}>Your course has been updated</MenuItem>
                    <MenuItem onClick={handleNotifClose}>Reminder: Meeting at 3 PM</MenuItem>
                  </>
                ) : (
                  <MenuItem disabled>No new notifications</MenuItem>
                )}
              </Menu>
            </>
          )}

          {/* Auth Section */}
          {isAuthenticated() ? (
            isMainLayout ? (
              <>
                <Tooltip title="Account settings">
                  <IconButton
                    onClick={handleMenuOpen}
                    size="small"
                    aria-controls={open ? "account-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                  >
                    <Avatar
                      sx={{ bgcolor: "primary.main", width: 32, height: 32 }}
                      alt={user?.name || "User"}
                    >
                      {user?.name ? user.name[0].toUpperCase() : "U"}
                    </Avatar>
                  </IconButton>
                </Tooltip>

                <Menu
                  id="account-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleMenuClose}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                >
                  <MenuItem disabled>
                    <ListItemText
                      primary={user?.name || "User"}
                      secondary={`${user?.email || ""}${user?.role ? ` (${user.role})` : ""}`}
                    />
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleProfile}>View Profile</MenuItem>
                  <MenuItem onClick={handleLogout}>Sign Out</MenuItem>
                </Menu>
              </>
            ) : (
              <Button variant="outlined" size="small" onClick={handleLogout}>
                Logout
              </Button>
            )
          ) : (
            <>
              <Button component={Link} to="/login" variant="outlined" size="small">
                Login
              </Button>
              <Button component={Link} to="/signup" variant="contained" size="small">
                Sign up
              </Button>
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
