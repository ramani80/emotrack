// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Box, Button, Typography, TextField, Paper } from '@mui/material';
// import apiService from "../../services/axiosService"; 
// import { toast } from 'react-toastify'; // Import toast

// const PrimaryLogin = () => {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const navigate = useNavigate();

//     const handleLogin = async () => {
//         try {
//             const response = await apiService({
//                 method: 'post',
//                 url: '/auth/login', 
//                 data: { email, password },
//             });

//             toast.success('Login Successful'); // Show success toast
//             navigate('/groupmanagerdash'); // Navigate to the manager dashboard
//         } catch (error) {
//             toast.error(error.response?.data?.message || 'Invalid credentials'); // Show error toast
//         }
//     };

//     const handleSignup = () => {
//         navigate('/Gmsignup'); // Navigate to Signup Page
//     };

//     return (
//         <Box
//             sx={{
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 height: '100vh',
//                 background: 'linear-gradient(135deg, #141e30, #243b55)',
//                 fontFamily: 'Arial, sans-serif',
//                 color: '#ffffff',
//                 padding: 2
//             }}
//         >
//             <Paper
//                 elevation={3}
//                 sx={{
//                     padding: 4,
//                     borderRadius: 2,
//                     boxShadow: '0 8px 15px rgba(0, 0, 0, 0.3)',
//                     textAlign: 'center',
//                     maxWidth: 400,
//                     width: '100%',
//                     transition: 'transform 0.3s ease, box-shadow 0.3s ease',
//                     '&:hover': {
//                         transform: 'scale(1.05)',
//                         boxShadow: '0 10px 20px rgba(0, 0, 0, 0.4)',
//                     }
//                 }}
//             >
//                 <Typography variant="h4" sx={{ marginBottom: 3, color: '#243b55', fontWeight: 'bold' }}>
//                     Manager Login
//                 </Typography>
//                 <Box sx={{ marginBottom: 2 }}>
//                     <TextField
//                         fullWidth
//                         label="Enter your email"
//                         variant="outlined"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         sx={{
//                             marginBottom: 2,
//                             '& .MuiOutlinedInput-root': {
//                                 borderRadius: '8px',
//                             },
//                             '& .Mui-focused': {
//                                 borderColor: '#007bff',
//                                 boxShadow: '0 0 5px rgba(0, 123, 255, 0.5)',
//                             },
//                         }}
//                     />
//                 </Box>
//                 <Box sx={{ marginBottom: 3 }}>
//                     <TextField
//                         fullWidth
//                         label="Enter your password"
//                         type="password"
//                         variant="outlined"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         sx={{
//                             '& .MuiOutlinedInput-root': {
//                                 borderRadius: '8px',
//                             },
//                             '& .Mui-focused': {
//                                 borderColor: '#007bff',
//                                 boxShadow: '0 0 5px rgba(0, 123, 255, 0.5)',
//                             },
//                         }}
//                     />
//                 </Box>
//                 <Button
//                     fullWidth
//                     variant="contained"
//                     onClick={handleLogin}
//                     sx={{
//                         marginBottom: 2,
//                         padding: '12px 20px',
//                         borderRadius: '8px',
//                         background: 'linear-gradient(135deg, #062b53, #1b4f72)',
//                         fontSize: '18px',
//                         fontWeight: 'bold',
//                         '&:hover': {
//                             background: 'linear-gradient(135deg, #8ca 8c5, #6d8bb0)',
//                             color: '#062b53',
//                             transform: 'translateY(-2px)',
//                         },
//                     }}
//                 >
//                     Login as Manager
//                 </Button>
//                 <Button fullWidth variant="outlined" onClick={handleSignup}>
//                     Sign Up
//                 </Button>
//                 <Typography variant="body2" sx={{ color: '#555', marginTop: 2 }}>
//                     Or continue with
//                 </Typography>
//                 <Button
//                     fullWidth
//                     variant="contained"
//                     sx={{
//                         marginTop: 2,
//                         padding: '12px 20px',
//                         borderRadius: '8px',
//                         background: 'linear-gradient(135deg, #db4437, #d63929)',
//                         fontSize: '18px',
//                         fontWeight: 'bold',
//                         '&:hover': {
//                             background: 'linear-gradient(135deg, #f56c5c, #d63929)',
//                             color: '#730000',
//                             transform: 'translateY(-2px)',
//                         },
//                     }}
//                 >
//                     Continue with Google
//                 </Button>
//             </Paper>
//         </Box>
//     );
// };

// export default PrimaryLogin;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography, TextField, Paper } from '@mui/material';
import apiService from "../../services/axiosService"; 
import { toast } from 'react-toastify';
import { styled, keyframes } from '@mui/system';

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
    pointerEvents: 'none',
});

const Bubble = styled(Box)(({ size, delay, left }) => ({
    position: 'absolute',
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.3)',
    animation: `${float} 20s linear infinite`,
    width: size,
    height: size,
    animationDelay: delay,
    left: left,
    bottom: 0,
}));

const PrimaryLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [bubbles, setBubbles] = useState([]);
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await apiService({
                method: 'post',
                url: '/auth/login', 
                data: { email, password },
            });

            toast.success('Login Successful');
            navigate('/groupmanagerdash');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Invalid credentials');
        }
    };

    const handleSignup = () => {
        navigate('/Gmsignup');
    };

    const generateBubble = () => {
        const sizes = ['150px', '180px', '200px', '220px', '250px'];
        const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
        const randomLeft = Math.random() * 100;
        const randomDelay = `${Math.random() * -20}s`;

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
                    zIndex: 1,
                    '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.4)',
                    }
                }}
            >
                <Typography variant="h4" sx={{ marginBottom: 3, color: '#243b55', fontWeight: 'bold' }}>
                    Manager Login
                </Typography>
                <Box sx={{ marginBottom: 2 }}>
                    <TextField
                        fullWidth
                        label="Enter your email"
                        variant="outlined"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        sx={{
                            marginBottom: 2,
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                            },
                            '& .Mui-focused': {
                                borderColor: '#007bff',
                                boxShadow: '0 0 5px rgba(0, 123, 255, 0.5)',
                            },
                        }}
                    />
                </Box>
                <Box sx={{ marginBottom: 3 }}>
                    <TextField
                        fullWidth
                        label="Enter your password"
                        type="password"
                        variant="outlined"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                            },
                            '& .Mui-focused': {
                                borderColor: '#007bff',
                                boxShadow: '0 0 5px rgba(0, 123, 255, 0.5)',
                            },
                        }}
                    />
                </Box>
                <Button
                    fullWidth
                    variant="contained"
                    onClick={handleLogin}
                    sx={{
                        marginBottom: 2,
                        padding: '12px 20px',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #062b53, #1b4f72)',
                        fontSize: '18px',
                        fontWeight: 'bold',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #8ca8c5, #6d8bb0)',
                            color: '#062b53',
                            transform: 'translateY(-2px)',
                        },
                    }}
                >
                    Login as Manager
                </Button>
                <Button 
                    fullWidth 
                    variant="outlined" 
                    onClick={handleSignup}
                >
                    Sign Up
                </Button>
                <Typography variant="body2" sx={{ color: '#555', marginTop: 2 }}>
                    Or continue with
                </Typography>
                <Button
                    fullWidth
                    variant="contained"
                    sx={{
                        marginTop: 2,
                        padding: '12px 20px',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #db4437, #d63929)',
                        fontSize: '18px',
                        fontWeight: 'bold',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #f56c5c, #d63929)',
                            color: '#730000',
                            transform: 'translateY(-2px)',
                        },
                    }}
                >
                    Continue with Google
                </Button>
            </Paper>
        </Box>
    );
};

export default PrimaryLogin;