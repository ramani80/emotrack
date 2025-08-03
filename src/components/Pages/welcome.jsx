import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography, Paper, SvgIcon } from '@mui/material';
import { styled, keyframes } from '@mui/system';

// Keyframes for the floating animation
const float = keyframes`
    0% {
        transform: translateY(0);
        opacity: 1;
    }
    100% {
        transform: translateY(-200vh);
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
    pointerEvents: 'none', // Prevent interaction with the bubbles
});

const Bubble = styled(Box)(({ size, delay, left }) => ({
    position: 'absolute',
    borderRadius: '50%',
    background: '#ffcb37', // Bubble color
    animation: `${float} 18s linear infinite`,
    width: size,
    height: size,
    animationDelay: delay,
    left: left,
    bottom: 0, // Start from the bottom
}));

const LockIcon = styled(Box)({
    position: 'absolute',
    top: '40px',
    right: '40px',
    width: '60px',
    height: '60px',
    background: '#FF4B8B',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 20px rgba(255, 75, 139, 0.3)',
    zIndex: 2,
    animation: 'pulse 2s infinite',
});

const LoginCard = styled(Paper)({
    width: '100%',
    maxWidth: '500px',
    padding: '40px',
    position: 'relative',
    zIndex: 1,
    backdropFilter: 'blur(10px)',
    borderRadius: '16px', // Curved edges
    border: '2px solid rgba(255, 205, 55, 0.8)', // Outline color matching the background
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // Light background for the card
    boxShadow: '0 8px 15px rgba(0, 0, 0, 0.2)', // Subtle shadow
});

const FrontLogin = () => {
    const navigate = useNavigate();
    const [bubbles, setBubbles] = useState([]);

    const generateBubble = () => {
        const sizes = ['150px', '180px', '200px', '220px', '250px'];
        const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
        const randomLeft = Math.random() * 100; // Random position from 0% to 100%
        const randomDelay = `${Math.random() * -20}s`; // Random negative delay for animation

        // Ensure the bubble object is valid
        const newBubble = {
            size: randomSize,
            delay: randomDelay,
            left: `${randomLeft}%`,
        };

        setBubbles((prevBubbles) => [...prevBubbles, newBubble]);
    };

    useEffect(() => {
        // Generate initial bubbles
        for (let i = 0; i < 10; i++) {
            generateBubble();
        }

        const interval = setInterval(generateBubble, 1000); // Generate a new bubble every second
        return () => clearInterval(interval); // Cleanup on unmount
    }, []);

    return (
        <Box className="login-container" sx={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            background: '#ff861f', // Background color
            padding: '20px', 
            position: 'relative', 
            overflow: 'hidden' 
        }}>
            <AnimationWrapper>
                {bubbles.map((bubble, index) => (
                    <Bubble key={index} size={bubble.size} delay={bubble.delay} left={bubble.left} />
                ))}
            </AnimationWrapper>

            <LockIcon>
                <SvgIcon sx={{ width: '30px', height: '30px', color: 'white' }}>
                    <path d="M12 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z" />
                </SvgIcon>
            </LockIcon>

            <LoginCard elevation={3}>
                <Box textAlign="left" mb={4}>
                    <Typography variant="h4" sx={{ 
                        background: 'linear-gradient(135deg, #6C2FD9 0%, #9B6DFF 100%)', 
                        WebkitBackgroundClip: 'text', 
                        WebkitTextFillColor: 'transparent', 
                        fontWeight: 700, 
                        mb: 1 
                    }}>
                        Login/Sign up Forms
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        To Compliment Your Website, 2025
                    </Typography>
                </Box>

                <Box display="flex" flexDirection="column" gap={2}>
                    <Button variant="outlined" onClick={() => navigate('/secondary')} sx={{ 
                        padding: '24px', 
                        borderRadius: '16px', 
                        transition: 'all 0.3s ease', 
                        '&:hover': { 
                            transform: 'translateY(-4px)', 
                            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)', 
                            background: 'linear-gradient(135deg, #FF4B8B 0%, #FF6B9F 100%)', 
                            color: 'white' 
                        } 
                    }}>
                        <Box display="flex" alignItems="center" gap={2}>
                            <SvgIcon sx={{ width: '24px', height: '24px', color: '#6B7280' }}>
                                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05.02.01.03.03.04.04 1.14.83 1.93 1.94 1.93 3.41V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                            </SvgIcon>
                            <Box textAlign="left">
                                <Typography variant="h6" sx={{ color: '#1F2937', mb: 0.5 }}>Manager</Typography>
                                <Typography variant="body2" color="textSecondary">Manage your team and projects</Typography>
                            </Box>
                        </Box>
                    </Button>

                    <Button variant="outlined" onClick={() => navigate('/primarylogin')} sx={{ 
                        padding: '24px', 
                        borderRadius: '16px', 
                        transition: 'all 0.3s ease', 
                        '&:hover': { 
                            transform: 'translateY(-4px)', 
                            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)', 
                            background: 'linear-gradient(135deg, #FF9F43 0%, #FFB067 100%)', 
                            color: 'white' 
                        } 
                    }}>
                        <Box display="flex" alignItems="center" gap={2}>
                            <SvgIcon sx={{ width: '24px', height: '24px', color: '#6B7280' }}>
                                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H 4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
                            </SvgIcon>
                            <Box textAlign="left">
                                <Typography variant="h6" sx={{ color: '#1F2937', mb: 0.5 }}>Group Manager</Typography>
                                <Typography variant="body2" color="textSecondary">Oversee multiple teams and departments</Typography>
                            </Box>
                        </Box>
                    </Button>
                </Box>
            </LoginCard>
        </Box>
    );
};

export default FrontLogin;