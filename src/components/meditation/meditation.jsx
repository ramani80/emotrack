import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Container,
  useTheme,
  IconButton,
  Fade,
  Grow
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { PlayCircleFill, StarFill, CheckCircleFill, Heart, Clock } from 'react-bootstrap-icons';

// Styled components with enhanced aesthetics
const StyledContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(2.5),
  background: 'linear-gradient(135deg, #2C3E50 0%, #3498DB 100%)',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)',
  },
}));

const GradientTypography = styled(Typography)(({ theme }) => ({
  background: 'linear-gradient(45deg, #E0C3FC, #8EC5FC)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  fontWeight: 800,
  textAlign: 'center',
  letterSpacing: '0.05em',
  textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
}));

const ScrollContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  overflowX: 'auto',
  gap: theme.spacing(3),
  width: '100%',
  maxWidth: 1200,
  marginBottom: theme.spacing(4),
  padding: theme.spacing(2),
  '&::-webkit-scrollbar': {
    height: 8,
  },
  '&::-webkit-scrollbar-track': {
    background: 'rgba(255,255,255,0.1)',
    borderRadius: 4,
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    '&:hover': {
      background: 'rgba(255,255,255,0.4)',
    },
  },
}));

const VideoCard = styled(Card)(({ theme, active }) => ({
  flex: 'none',
  width: 350,
  borderRadius: theme.spacing(2),
  overflow: 'hidden',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  transform: active ? 'scale(1.05)' : 'scale(1)',
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  boxShadow: active 
    ? '0 20px 30px rgba(0,0,0,0.3), 0 0 30px rgba(132, 190, 255, 0.3)'
    : '0 10px 20px rgba(0,0,0,0.15)',
  '&:hover': {
    cursor: 'pointer',
    transform: active ? 'scale(1.05)' : 'scale(1.02)',
    boxShadow: '0 15px 25px rgba(0,0,0,0.2)',
  },
}));

const VideoIframe = styled('iframe')({
  width: '100%',
  height: 200,
  border: 'none',
  borderRadius: '16px 16px 0 0',
});

const StyledButton = styled(Button)(({ theme, variant }) => ({
  background: variant === 'finish' 
    ? 'linear-gradient(45deg, #00C9FF, #92FE9D)'
    : 'linear-gradient(45deg, #FF9A9E, #FAD0C4)',
  color: 'white',
  padding: '15px 35px',
  borderRadius: 30,
  fontSize: '1.1rem',
  fontWeight: 600,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  textTransform: 'none',
  boxShadow: '0 10px 20px rgba(0, 0, 0, 0.15)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: variant === 'finish'
      ? 'linear-gradient(45deg, #92FE9D, #00C9FF)'
      : 'linear-gradient(45deg, #FAD0C4, #FF9A9E)',
    transform: 'translateY(-3px)',
    boxShadow: '0 15px 25px rgba(0, 0, 0, 0.25)',
  },
}));

const VideoInfo = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '8px 16px',
  borderBottom: '1px solid rgba(0,0,0,0.1)',
});

function Meditation() {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isVideoCompleted, setIsVideoCompleted] = useState(false);
  const [favoriteVideos, setFavoriteVideos] = useState(new Set());
  const navigate = useNavigate();
  const theme = useTheme();

  const youtubeLinks = [
    "https://www.youtube.com/embed/KbCrUaXee_w",
    "https://www.youtube.com/embed/another_video_id",
    "https://www.youtube.com/embed/yet_another_video_id"
  ];

  const videoTitles = [
    "Peaceful Mountain Meditation",
    "Zen Garden Relaxation",
    "Ocean Waves Mindfulness"
  ];

  const videoDurations = ["10:00", "15:00", "12:00"];

  const handleVideoChange = (index) => {
    setActiveVideoIndex(index);
    setIsVideoCompleted(false);
  };

  const handleFavoriteClick = (index, event) => {
    event.stopPropagation();
    const newFavorites = new Set(favoriteVideos);
    if (newFavorites.has(index)) {
      newFavorites.delete(index);
    } else {
      newFavorites.add(index);
    }
    setFavoriteVideos(newFavorites);
  };

  const handleExploreClick = () => {
    console.log("Exploring more content");
  };

  const handleFinishMeditation = () => {
    navigate("/nextpage");
  };

  const handleVideoEnd = () => {
    setIsVideoCompleted(true);
  };

  return (
    <StyledContainer>
      <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
        <Fade in timeout={1000}>
          <Box>
            <GradientTypography variant="h2" gutterBottom>
              Mindful Meditation
            </GradientTypography>
            
            <Typography 
              variant="h6" 
              sx={{ 
                color: 'rgba(255, 255, 255, 0.9)',
                mb: 4,
                fontWeight: 300,
                letterSpacing: '0.5px'
              }}
            >
              Find your inner peace through guided meditation sessions
            </Typography>
          </Box>
        </Fade>

        <ScrollContainer>
          {youtubeLinks.map((link, index) => (
            <Grow
              key={index}
              in
              timeout={500 + index * 200}
            >
              <VideoCard 
                active={activeVideoIndex === index}
                onClick={() => handleVideoChange(index)}
              >
                <VideoIframe
                  src={link}
                  title={videoTitles[index]}
                  allowFullScreen
                  onEnded={handleVideoEnd}
                />
                <VideoInfo>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Clock size={16} />
                    <Typography variant="body2" color="text.secondary">
                      {videoDurations[index]}
                    </Typography>
                  </Box>
                  <IconButton 
                    onClick={(e) => handleFavoriteClick(index, e)}
                    color={favoriteVideos.has(index) ? "error" : "default"}
                  >
                    <Heart />
                  </IconButton>
                </VideoInfo>
                <CardContent>
                  <Typography 
                    variant="h6" 
                    color="text.primary"
                    sx={{ fontWeight: 600 }}
                  >
                    {videoTitles[index]}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Guided meditation for relaxation and mindfulness
                  </Typography>
                </CardContent>
              </VideoCard>
            </Grow>
          ))}
        </ScrollContainer>

        <Box sx={{ 
          display: 'flex', 
          gap: 3, 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <StyledButton
            onClick={handleExploreClick}
            variant="contained"
          >
            Discover More <StarFill />
          </StyledButton>

          {isVideoCompleted && (
            <Fade in timeout={500}>
              <StyledButton
                onClick={handleFinishMeditation}
                variant="finish"
              >
                Complete Session <CheckCircleFill />
              </StyledButton>
            </Fade>
          )}
        </Box>
      </Container>
    </StyledContainer>
  );
}

export default Meditation;