import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  IconButton,
  Tooltip,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FireIcon from '@mui/icons-material/Whatshot';
import PersonIcon from '@mui/icons-material/Person';

const Percent = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const pointerPosition = 20; // Static position for slight symptoms

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        background: 'linear-gradient(135deg, #ebf5ff 0%, #f5f3ff 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Paper
        sx={{
          width: '100%',
          maxWidth: 800,
          margin: 2,
          padding: 4,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Grid container justifyContent="space-between" alignItems="center" mb={4}>
          <Grid item>
            <Typography variant="h6" color="textSecondary">
              {formatTime(currentTime)}
            </Typography>
          </Grid>
          <Grid item>
            <Grid container spacing={2} alignItems="center">
              <Grid item>
                <Tooltip title="Star Rating">
                  <IconButton>
                    <StarIcon sx={{ color: '#f59e0b' }} />
                  </IconButton>
                </Tooltip>
                <Typography variant="body1">112</Typography>
              </Grid>
              <Grid item>
                <Tooltip title="Flame Rating">
                  <IconButton>
                    <FireIcon sx={{ color: '#ef4444' }} />
                  </IconButton>
                </Tooltip>
                <Typography variant="body1">0</Typography>
              </Grid>
              <Grid item>
                <IconButton>
                  <PersonIcon sx={{ background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)', color: 'white' }} />
                </IconButton>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        <Box textAlign="center" mb={4}>
          <Typography variant="h4">{getGreeting()}</Typography>
          <Typography variant="h5" color="primary">
            You have <strong>slight symptoms</strong> of ADHD
          </Typography>
        </Box>

        <Box position="relative" width="20rem" height="10rem" mx="auto" mb={3}>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              borderRadius: '10rem 10rem 0 0',
              overflow: 'hidden',
              border: '4px solid #7c3aed',
            }}
          >
            <Box
              sx={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, #4ade80 0%, #facc15 50%, #ef4444 100%)',
              }}
            />
          </Box>

          <Box
            sx={{
              position: 'absolute',
              bottom: '-1.5rem',
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 1rem',
              fontWeight: 600,
              color: '#4b5563',
            }}
          >
            <span>Low</span>
            <span>Medium</span>
            <span>Strong</span>
          </Box>

          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              width: '0.25rem',
              height: '8rem',
              backgroundColor: '#111827',
              borderRadius: '0.25rem',
              transformOrigin: 'bottom center',
              transform: `rotate(${-90 + (pointerPosition * 1.8)}deg)`,
              transition: 'transform 0.5s ease',
            }}
          />
        </Box>

        <Typography variant="body1" sx={{ lineHeight: 1.7, color: '#4b5563', padding: '0 2rem', mb: 2.5 }}>
          Disclaimer: Your result has been computed based on the{' '}
          <a
            href="https://www.who.int"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#2563eb', fontWeight: 600, textDecoration: 'none' }}
          >
            WHO adult ADHD self-report scale (ASRS)
          </a>
          . For a comprehensive diagnosis, please consult a qualified healthcare professional.
        </Typography>

        <Box textAlign="center">
          <Button
            variant="contained"
            sx={{
              padding: '1rem 3rem',
              background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
              color: 'white',
              fontWeight: 700,
              borderRadius: '9999px',
              transition: 'all 0.2s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 4px 12px rgba(124, 58, 237, 0.25)',
              },
            }}
          >
            OK
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Percent;