import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import apiService from "../../services/axiosService"; 
import { styled, keyframes } from '@mui/system';
import { toast } from 'react-toastify'; // Import toast

// Keyframes for floating animation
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

// Styled components for animated bubbles
const AnimationWrapper = styled(Box)({
    position: 'fixed',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    zIndex: 0,
    pointerEvents: 'none', // Prevent interaction with bubbles
});

const Bubble = styled(Box)(({ size, delay, left }) => ({
    position: 'absolute',
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.3)', // Darker background color for bubbles
    animation: `${float} 20s linear infinite`,
    width: size,
    height: size,
    animationDelay: delay,
    left: left,
    bottom: 0, // Start from the bottom
}));

const Secondary = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [bubbles, setBubbles] = useState([]);
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await apiService({
                method: 'post',
                url: '/manager/login', 
                data: { email, password },
            });

            toast.success('Login Successful'); // Show success toast
            navigate('/managerdash'); 
        } catch (error) {
            toast.error(error.response?.data?.message || 'Invalid credentials'); // Show error toast
        }
    };

    const handleSignup = () => {
        navigate('/signup'); // Navigate to Signup Page
    };

    const generateBubble = () => {
        const sizes = ['150px', '180px', '200px', '220px', '250px'];
        const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
        const randomLeft = Math.random() * 100; // Random position from 0% to 100%
        const randomDelay = `${Math.random() * -20}s`; // Random negative delay for animation

        const newBubble = {
            size: randomSize,
            delay: randomDelay,
            left: `${randomLeft}%`,
        };

        setBubbles((prevBubbles) => [...prevBubbles, newBubble]);
    };

    useEffect(() => {
        for (let i = 0; i < 10; i++) {
 generateBubble();
        }
        const interval = setInterval(generateBubble, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                background: 'linear-gradient(135deg, #141e30, #243b55)',
                fontFamily: 'Arial, sans-serif',
                color: '#ffffff',
                padding: 2,
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Animated Background Bubbles */}
            <AnimationWrapper>
                {bubbles.map((bubble, index) => (
                    <Bubble key={index} size={bubble.size} delay={bubble.delay} left={bubble.left} />
                ))}
            </AnimationWrapper>

            {/* Login Card */}
            <Paper
                elevation={3}
                sx={{
                    padding: 4,
                    borderRadius: 2,
                    boxShadow: '0 8px 15px rgba(0, 0, 0, 0.3)',
                    textAlign: 'center',
                    maxWidth: 400,
                    width: '100%',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    zIndex: 1, // Ensure the paper is above the bubbles
                    '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.4)',
                    },
                }}
            >
                <Typography variant="h4" sx={{ marginBottom: 3, color: '#243b55', fontWeight: 'bold' }}>
                    Manager Login
                </Typography>
                <TextField
                    fullWidth
                    label="Enter your email"
                    variant="outlined"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{ marginBottom: 2 }}
                />
                <TextField
                    fullWidth
                    label="Enter your password"
                    type="password"
                    variant="outlined"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ marginBottom: 3 }}
                />
                <Button fullWidth variant="contained" onClick={handleLogin} sx={{ marginBottom: 2 }}>
                    Login
                </Button>
                <Button fullWidth variant="outlined" onClick={handleSignup}>
                    Sign Up
                </Button>
            </Paper>
        </Box>
    );
};

export default Secondary;