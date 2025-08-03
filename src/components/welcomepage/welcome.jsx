import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography, Paper } from '@mui/material';
import { styled, keyframes } from '@mui/system';

// Keyframe animation for floating effect
const floatAndFade = keyframes`
  0% {
    transform: translateY(100vh);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-20vh);
    opacity: 0;
  }
`;

const AnimationWrapper = styled(Box)({
    position: 'fixed',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    zIndex: 0,
    overflow: 'hidden',
});

const Bubble = styled(Box)(({ size, delay }) => ({
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: `${size * 0.6}px`,
    width: size,
    height: size,
    animation: `${floatAndFade} 8s linear infinite`,
    animationDelay: delay,
    willChange: 'transform, opacity',
    transform: 'translateZ(0)',
}));

const Welcome = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [emojis, setEmojis] = useState([]);
    const navigate = useNavigate();

    // Your specified emoji array
    const emotionEmojis = ['😊', '😄', '😃', '😀', '😆', '😅', '😂', '🤣', '😇', '😉'];

    const generateRandomEmoji = () => {
        return {
            emoji: emotionEmojis[Math.floor(Math.random() * emotionEmojis.length)],
            x: Math.random() * 100,
            y: 100, // Start from bottom
            duration: 20 + Math.random() * 4,
            delay: Math.random() * -20,
            size: 40 + Math.random() * 30, // Size range 40-70px
        };
    };

    useEffect(() => {
        // Generate initial set of emojis
        const initialEmojis = Array.from({ length: 30 }, () => generateRandomEmoji());
        setEmojis(initialEmojis);

        // Add new emojis periodically
        const interval = setInterval(() => {
            setEmojis(prevEmojis => {
                if (prevEmojis.length < 35) {
                    return [...prevEmojis, generateRandomEmoji()];
                }
                // Remove oldest emoji and add new one
                const newEmojis = [...prevEmojis.slice(1), generateRandomEmoji()];
                return newEmojis;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const handleNavigate = () => {
        navigate("/front");
    };

    return (
        <Box sx={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f6f0ff 0%, #e9f7ff 50%, #fff0f9 100%)',
            overflow: 'hidden'
        }}>
            <AnimationWrapper>
                {emojis.map((emojiData, index) => (
                    <Bubble
                        key={`${index}-${emojiData.emoji}`}
                        size={`${emojiData.size}`}
                        delay={`${emojiData.delay}s`}
                        sx={{
                            left: `${emojiData.x}%`,
                            animationDuration: `${emojiData.duration}s`,
                        }}
                    >
                        {emojiData.emoji}
                    </Bubble>
                ))}
            </AnimationWrapper>

            <Paper 
                elevation={3} 
                sx={{
                    position: 'relative',
                    maxWidth: 450,
                    width: '90%',
                    padding: '3rem 2rem',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '24px',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                    zIndex: 1,
                    textAlign: 'center'
                }}
            >
                <Box mb={4}>
                    <Typography 
                        variant="h4" 
                        sx={{ 
                            fontWeight: 'bold', 
                            mb: 1 
                        }}
                    >
                        Welcome to
                    </Typography>
                    <Typography 
                        variant="h2" 
                        sx={{
                            fontWeight: '800',
                            background: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 50%, #ec4899 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            letterSpacing: '1px'
                        }}
                    >
                        EmoTrack
                    </Typography>
                </Box>

                <Typography 
                    variant="body1" 
                    sx={{ 
                        fontSize: '1.25rem', 
                        color: '#4b5563', 
                        mb: 4 
                    }}
                >
                    Your daily companion for emotional wellness
                    <span style={{ marginLeft: '0.5rem' }}>✨</span>
                </Typography>

                <Button
                    variant="contained"
                    onClick={handleNavigate}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    sx={{
                        background: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)',
                        color: 'white',
                        fontSize: '1.125rem',
                        fontWeight: '600',
                        borderRadius: '12px',
                        padding: '1rem 2.5rem',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 8px 25px rgba(124, 58, 237, 0.25)',
                            background: 'linear-gradient(135deg, #6b21a8 0%, #2563eb 100%)',
                        },
                    }}
                >
                    <span>Get Started</span>
                    <span style={{ marginLeft: '8px' }}>🚀</span>
                </Button>
            </Paper>
        </Box>
    );
};

export default Welcome;