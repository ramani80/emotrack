import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Grid,
  Paper,
  Card,
  CardContent,
  Chip,
  IconButton,
  BottomNavigation,
  BottomNavigationAction,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import FireIcon from "@mui/icons-material/Whatshot";
import BookIcon from "@mui/icons-material/Book";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CommentIcon from "@mui/icons-material/Comment";
import SpaIcon from "@mui/icons-material/Spa";

function Stat() {
  const navigate = useNavigate();

  const handleStartTest = () => {
    navigate("/front");
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f8f9fd" }}>
      <AppBar position="sticky" sx={{ background: "#ffffff", boxShadow: "0 2px 15px rgba(0, 0, 0, 0.03)" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography variant="body2" sx={{ color: "#64748b" }}>
              2:59 PM
            </Typography>
          </Box>
          <IconButton sx={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }} />
        </Toolbar>
      </AppBar>

      <Box sx={{ padding: 3, textAlign: "center" }}>
        <Typography variant="h4" sx={{ color: "white", background: "linear-gradient(135deg, #1e293b, #334155)", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Good Afternoon
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, marginY: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <StarIcon sx={{ color: "#64748b" }} />
            <Typography variant="body1" sx={{ fontWeight: 600, color: "#64748b" }}>112</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <FireIcon sx={{ color: "#64748b" }} />
            <Typography variant="body1" sx={{ fontWeight: 600, color: "#64748b" }}>7</Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ padding: 3 }}>
        <Typography variant="h5" sx={{ marginBottom: 2 }}>Latest Releases</Typography>
        <Grid container spacing={2}>
          {["Beat Procrastination", "Pomodoro Technique", "Make It Urgent"].map((title, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ borderRadius: 2, position: "relative", overflow: "hidden", transition: "transform 0.3s ease", "&:hover": { transform: "translateY(-4px)" } }}>
                <CardContent sx={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 2, background: "rgba(0,0,0,0.6)" }}>
                  <Typography variant="h6" sx={{ color: "white" }}>{title}</Typography>
                  <Chip label="New" sx={{ marginTop: 1, background: "rgba(255, 255, 255, 0.2)", color: "white" }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ padding: 3, marginBottom: 4 }}>
        <Card sx={{ background: "linear-gradient(135deg, #818cf8, #6366f1)", borderRadius: 2, padding: 3, color: "white", textAlign: "center" }}>
          <CardContent>
            <Typography variant="h5">ADHD Test</Typography>
            <Typography variant="body1" sx={{ opacity: 0.9, marginBottom: 2 }}>Take a quick assessment to check your symptoms</Typography>
            <Button variant="contained" onClick={handleStartTest} sx={{ background: "white", color: "#6366f1", borderRadius: 2 }}>
              Start Assessment
            </Button>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ padding: 3 }}>
        <Typography variant="h5" sx={{ marginBottom: 2 }}>Managing ADHD</Typography>
        <Grid container spacing={2}>
          {["Overcoming Challenges", "Lost Belongings", "Bring it on"].map((title, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ borderRadius: 2, position: "relative", overflow: "hidden", transition: "transform 0.3s ease", "&:hover": { transform: "translateY(-4px)" } }}>
                <CardContent sx={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 2, background: "rgba(0,0,0,0.6)" }}>
                  <Typography variant="h6" sx={{ color: "white" }}>{title}</Typography>
                  <Chip label="Guide" sx={{ marginTop: 1, background: "rgba(255, 255, 255, 0.2)", color: "white" }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <BottomNavigation sx={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "white", boxShadow: "0 -2px 15px rgba(0, 0, 0, 0.05)" }}>
        <BottomNavigationAction label="Learn" icon={<BookIcon />} />
        <BottomNavigationAction label="Planner" icon={<CalendarTodayIcon />} />
        <BottomNavigationAction label="Reflect" icon={<CommentIcon />} />
        <BottomNavigationAction label="Meditate" icon={<SpaIcon />} />
      </BottomNavigation>
    </Box>
  );
}

export default Stat;