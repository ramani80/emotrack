import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmployeeLogin.css';

const EmployeeLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
        // Add logic to validate employee credentials (this is a mock-up)
        if (email === 'employee1@emotrack.com' && password === '123456') {
            navigate('/employee-dashboard'); // Redirect to employee dashboard after login
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Employee Login</h2>
                <div className="input-group">
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} 
                    />
                </div>
                <div className="input-group">
                    <input 
                        type="password" 
                        placeholder="Enter your password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                </div>
                <button onClick={handleLogin} className="login-btn">Login</button>
                <p>Or continue with</p>
                <button className="google-btn">Continue with Google</button>
            </div>
        </div>
    );
};

export default EmployeeLogin;

