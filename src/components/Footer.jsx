import React from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TelegramIcon from "@mui/icons-material/Telegram";
import TwitterIcon from "@mui/icons-material/Twitter";

const Footer = () => {
  return (
    <footer className="py-6 text-center">
      {/* Divider */}
      <Divider sx={{ my: 2 }} />

      {/* Follow Us Section */}
      <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 1 }}>
        Follow us
      </Typography>

      <div className="flex justify-center space-x-3 mb-2">
        <IconButton
          component="a"
          href="https://facebook.com"
          target="_blank"
          rel="noopener"
          aria-label="Facebook"
          size="small"
          sx={{ color: "#2563EB" }}
        >
          <FacebookIcon fontSize="small" />
        </IconButton>
        <IconButton
          component="a"
          href="https://instagram.com"
          target="_blank"
          rel="noopener"
          aria-label="Instagram"
          size="small"
          sx={{ color: "#2563EB" }}
        >
          <InstagramIcon fontSize="small" />
        </IconButton>
        <IconButton
          component="a"
          href="https://youtube.com"
          target="_blank"
          rel="noopener"
          aria-label="YouTube"
          size="small"
          sx={{ color: "#2563EB" }}
        >
          <YouTubeIcon fontSize="small" />
        </IconButton>
        <IconButton
          component="a"
          href="https://t.me"
          target="_blank"
          rel="noopener"
          aria-label="Telegram"
          size="small"
          sx={{ color: "#2563EB" }}
        >
          <TelegramIcon fontSize="small" />
        </IconButton>
        <IconButton
          component="a"
          href="https://twitter.com"
          target="_blank"
          rel="noopener"
          aria-label="Twitter"
          size="small"
          sx={{ color: "#2563EB" }}
        >
          <TwitterIcon fontSize="small" />
        </IconButton>
      </div>

      {/* Footer Text */}
      <Typography variant="caption" color="textSecondary">
        © {new Date().getFullYear()} EduWeb. All rights reserved.
      </Typography>
    </footer>
  );
};

export default Footer;
