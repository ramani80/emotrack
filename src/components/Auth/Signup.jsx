// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Box, Button, TextField, Typography, Paper } from '@mui/material';
// import apiService from "../../services/axiosService";

// const Signup = () => {
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [formData, setFormData] = useState({ name: '', email: '', password: '' });
//     const navigate = useNavigate();

//     // Update formData whenever name, email, or password changes
//     useEffect(() => {
//         setFormData({ name, email, password });
//     }, [name, email, password]);

//     const handleSignup = async () => {
//         try {
//             const response = await apiService({
//                 method: 'post',
//                 url: '/manager/signup',
//                 data: formData,
//             });
//             alert(response.data.message);
//             navigate('/secondary'); // Redirect to login after signup
//         } catch (error) {
//             alert(error.response?.data?.message || 'Signup failed');
//         }
//     };

//     return (
//         <Box
//             sx={{
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 height: '100vh',
//                 background: 'linear-gradient(135deg, #141e30, #243b55)',
//             }}
//         >
//             <Paper sx={{ padding: 4, textAlign: 'center', maxWidth: 400, width: '100%' }}>
//                 <Typography variant="h4" sx={{ mb: 3, color: '#243b55', fontWeight: 'bold' }}>
//                     Sign Up
//                 </Typography>
//                 <TextField fullWidth label="Name" variant="outlined" value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
//                 <TextField fullWidth label="Email" variant="outlined" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} />
//                 <TextField fullWidth label="Password" type="password" variant="outlined" value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 3 }} />
//                 <Button fullWidth variant="contained" onClick={handleSignup}>
//                     Sign Up
//                 </Button>
//             </Paper>
//         </Box>
//     );
// };

// export default Signup;
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Box, Button, TextField, Typography, Paper } from '@mui/material';
// import apiService from "../../services/axiosService";
// import { toast } from 'react-toastify'; // Import toast

// const Signup = () => {
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [formData, setFormData] = useState({ name: '', email: '', password: '' });
//     const navigate = useNavigate();

//     // Update formData whenever name, email, or password changes
//     useEffect(() => {
//         setFormData({ name, email, password });
//     }, [name, email, password]);

//     const handleSignup = async () => {
//         try {
//             const response = await apiService({
//                 method: 'post',
//                 url: '/manager/signup',
//                 data: formData,
//             });
//             toast.success('Account created successfully!'); // Show success toast
//             navigate('/primarylogin'); // Redirect to login after signup
//         } catch (error) {
//             toast.error(error.response?.data?.message || 'Signup failed'); // Show error toast
//         }
//     };

//     return (
//         <Box
//             sx={{
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 height: '100vh',
//                 background: 'linear-gradient(135deg, #141e30, #243b55)',
//             }}
//         >
//             <Paper sx={{ padding: 4, textAlign: 'center', maxWidth: 400, width: '100%' }}>
//                 <Typography variant="h4" sx={{ mb: 3, color: '#243b55', fontWeight: 'bold' }}>
//                     Sign Up
//                 </Typography>
//                 <TextField 
//                     fullWidth 
//                     label="Name" 
//                     variant="outlined" 
//                     value={name} 
//                     onChange={(e) => setName(e.target.value)} 
//                     sx={{ mb: 2 }} 
//                 />
//                 <TextField 
//                     fullWidth 
//                     label="Email" 
//                     variant="outlined" 
//                     value={email} 
//                     onChange={(e) => setEmail(e.target.value)} 
//                     sx={{ mb: 2 }} 
//                 />
//                 <TextField 
//                     fullWidth 
//                     label="Password" 
//                     type="password" 
//                     variant="outlined" 
//                     value={password} 
//                     onChange={(e) => setPassword(e.target.value)} 
//                     sx={{ mb: 3 }} 
//                 />
//                 <Button fullWidth variant="contained" onClick={handleSignup}>
//                     Sign Up
//                 </Button>
//             </Paper>
//         </Box>
//     );
// };

// export default Signup;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Box, Button, TextField, Typography, Paper } from '@mui/material';
// import apiService from "../../services/axiosService";
// import { toast } from 'react-toastify';

// const Signup = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         password: ''
//     });
//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         setFormData(prev => ({
//             ...prev,
//             [e.target.name]: e.target.value
//         }));
//     };

//     const handleSignup = async () => {
//         try {
//             const response = await apiService({
//                 method: 'post',
//                 url: '/manager/signup',
//                 data: formData,
//             });
            
//             if (response.data) {
//                 toast.success('Account created successfully!');
//                 navigate('/primarylogin');
//             }
//         } catch (error) {
//             toast.error(error.message || 'Signup failed');
//         }
//     };

//     return (
//         <Box sx={{
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             height: '100vh',
//             background: 'linear-gradient(135deg, #141e30, #243b55)',
//         }}>
//             <Paper sx={{ padding: 4, textAlign: 'center', maxWidth: 400, width: '100%' }}>
//                 <Typography variant="h4" sx={{ mb: 3, color: '#243b55', fontWeight: 'bold' }}>
//                     Sign Up
//                 </Typography>
//                 {Object.entries({
//                     name: 'Name',
//                     email: 'Email',
//                     password: 'Password'
//                 }).map(([key, label]) => (
//                     <TextField
//                         key={key}
//                         fullWidth
//                         name={key}
//                         label={label}
//                         type={key === 'password' ? 'password' : 'text'}
//                         variant="outlined"
//                         value={formData[key]}
//                         onChange={handleChange}
//                         sx={{ mb: 2 }}
//                     />
//                 ))}
//                 <Button 
//                     fullWidth 
//                     variant="contained" 
//                     onClick={handleSignup}
//                     disabled={!formData.email || !formData.password || !formData.name}
//                 >
//                     Sign Up
//                 </Button>
//             </Paper>
//         </Box>
//     );
// };

// export default Signup;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import apiService from "../../services/axiosService";
import { toast } from 'react-toastify';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSignup = async () => {
        try {
            const response = await apiService({
                method: 'post',
                url: '/manager/signup',
                data: formData,
            });
            
            if (response.data) {
                toast.success('Account created successfully!');
                navigate('/secondary');
            }
        } catch (error) {
            toast.error(error.message || 'Signup failed');
        }
    };

    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            background: 'linear-gradient(135deg, #141e30, #243b55)',
        }}>
            <Paper sx={{ padding: 4, textAlign: 'center', maxWidth: 400, width: '100%' }}>
                <Typography variant="h4" sx={{ mb: 3, color: '#243b55', fontWeight: 'bold' }}>
                    Sign Up
                </Typography>
                {Object.entries({
                    name: 'Name',
                    email: 'Email',
                    password: 'Password'
                }).map(([key, label]) => (
                    <TextField
                        key={key}
                        fullWidth
                        name={key}
                        label={label}
                        type={key === 'password' ? 'password' : 'text'}
                        variant="outlined"
                        value={formData[key]}
                        onChange={handleChange}
                        sx={{ mb: 2 }}
                    />
                ))}
                <Button 
                    fullWidth 
                    variant="contained" 
                    onClick={handleSignup}
                    disabled={!formData.email || !formData.password || !formData.name}
                >
 Sign Up
                </Button>
            </Paper>
        </Box>
    );
};

export default Signup;