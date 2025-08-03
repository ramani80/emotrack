import React from "react";
import { Box, Button, Typography, Paper } from "@mui/material";

function Neutral() {
  const youtubeLink = "https://www.youtube.com/embed/azv8eJgoGLk"; // Replace VIDEO_ID with your link ID.

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f4f9",
        padding: 2,
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <Typography variant="h4" sx={{ fontWeight: "bold", fontStyle: "italic", color: "#23786f", mb: 1 }}>
        EXERCISE
        <br />
        VIDEO
      </Typography>
      <Typography variant="body1" sx={{ color: "#777", mb: 2 }}></Typography>

      {/* Card Section */}
      <Paper
        elevation={3}
        sx={{
          background: "white",
          borderRadius: "12px",
          width: "350px",
          padding: 2,
          mb: 2,
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, color: "#333" }}>
          CHILL & RELAX
        </Typography>
        <Box sx={{ width: "100%", borderRadius: "8px", overflow: "hidden" }}>
          <iframe
            width="100%"
            height="200"
            src={youtubeLink}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </Box>
      </Paper>

      {/* Explore Button */}
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#4b48e3",
          color: "white",
          fontSize: "0.9rem",
          fontWeight: "bold",
          padding: "10px 20px",
          borderRadius: "20px",
          "&:hover": {
            backgroundColor: "#3b37b0",
          },
        }}
      >
        Explore More Content
      </Button>
    </Box>
  );
}

export default Neutral;