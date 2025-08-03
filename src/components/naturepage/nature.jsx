import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Typography, Grid, Card, CardContent } from "@mui/material";
import { styled } from "@mui/system";

// Styled components for enhanced UI
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "20px",
  overflow: "hidden",
  boxShadow: theme.shadows[3],
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: theme.shadows[6],
  },
}));

const VideoIframe = styled("iframe")({
  width: "100%",
  aspectRatio: "16/9",
  border: "none",
});

const Nature = () => {
  const navigate = useNavigate();

  const videos = [
    {
      url: "https://www.youtube.com/embed/KbCrUaXee_w",
      title: "Morning Meditation",
      description: "Start your day with this calming 10-minute meditation practice",
    },
    {
      url: "https://www.youtube.com/embed/inpok4MKVLM",
      title: "Mindful Breathing",
      description: "A gentle guide to mindful breathing techniques",
    },
    {
      url: "https://www.youtube.com/embed/O-6f5wQXSu8",
      title: "Evening Relaxation",
      description: "Wind down with this peaceful meditation session",
    },
    {
      url: "https://www.youtube.com/embed/86m4RC_ADEY",
      title: "Nature Sounds",
      description: "Immerse yourself in calming nature sounds",
    },
    {
      url: "https://www.youtube.com/embed/ZToicYcHIOU",
      title: "Deep Sleep Meditation",
      description: "Peaceful meditation to help you achieve restful sleep",
    },
    {
      url: "https://www.youtube.com/embed/U9YKY7fdwyg",
      title: "Stress Relief",
      description: "Release tension and find peace with this guided meditation",
    },
  ];

  const handleFinishClick = () => {
    navigate("/nextpage");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        padding: "4rem 2rem",
        background: "linear-gradient(109.6deg, rgba(223,234,247,1) 11.2%, rgba(244,248,252,1) 91.1%)",
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontWeight: 800,
          background: "linear-gradient(90deg, #4b48e3 0%, #6366f1 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "1rem",
          animation: "fadeIn 0.8s ease-out",
        }}
      >
        Meditation Journey
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "#64748b",
          marginBottom: "3rem",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
          lineHeight: 1.7,
          animation: "fadeIn 0.8s ease-out 0.2s backwards",
        }}
      >
        Discover inner peace through our carefully curated collection of meditation videos. Take a moment to breathe, reflect, and find your center.
      </Typography>

      <Grid container spacing={2} sx={{ maxWidth: "1200px", margin: "0 auto 3rem auto", padding: "1rem" }}>
        {videos.map((video, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <StyledCard>
              <VideoIframe
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e293b", marginBottom: "0.5rem" }}>
                  {video.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b", lineHeight: 1.5 }}>
                  {video.description}
                </Typography>
              </CardContent>
            </StyledCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ display: "flex", gap: 2, justifyContent: "center", marginTop: 2 }}>
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(90deg, #4b48e3 0%, #6366f1 100%)",
            color: "white",
            fontSize: "1.1rem",
            fontWeight: 600,
            padding: "1rem 2.5rem",
            borderRadius: "9999px",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              transform: "scale(1.05)",
              boxShadow: "0 10px 15px -3px rgb(99 102 241 / 0.3)",
            },
          }}
        >
          Discover More
        </Button>
        <Button
          onClick={handleFinishClick}
          variant="contained"
          sx={{
            background: "linear-gradient(90deg, #22c55e 0%, #16a34a 100%)",
            color: "white",
            fontSize: "1.1rem",
            fontWeight: 600,
            padding: "1rem 2.5rem",
            borderRadius: "9999px",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              transform: "scale(1.05)",
              boxShadow: "0 10px 15px -3px rgb(34 197 94 / 0.3)",
            },
          }}
        >
          Complete Journey ✨
        </Button>
      </Box>
    </Box>
  );
}

export default Nature;