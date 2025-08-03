import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FrontLogin.css';

const FrontLogin = () => {
    const navigate = useNavigate();

    return (
        <div className="login-container">
            {/* Background Animation Elements */}
            <div className="animation-wrapper">
                <div className="bubble bubble-1"></div>
                <div className="bubble bubble-2"></div>
                <div className="bubble bubble-3"></div>
                <div className="bubble bubble-4"></div>
            </div>

            {/* Lock Icon */}
            <div className="lock-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="currentColor"/>
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z" fill="currentColor"/>
                </svg>
            </div>

            <div className="login-card">
                <div className="header-section">
                    <h1>Login/Sign up Forms</h1>
                    <p>To Compliment Your Website, 2025</p>
                </div>
                
                <div className="roles-container">
                    {/* <button 
                        className="role-button employee"
                        onClick={() => navigate('/Employee-Login')}
                    >
                        <div className="icon-wrapper">
                            <svg className="role-icon" viewBox="0 0 24 24" fill="none">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                            </svg>
                        </div>
                        <div className="button-content">
                            <span className="role-title">Employee</span>
                            <span className="role-description">Access your personal dashboard</span>
                        </div>
                    </button> */}

                    <button 
                        className="role-button manager"
                        onClick={() => navigate('/manager-login')}
                    >
                        <div className="icon-wrapper">
                            <svg className="role-icon" viewBox="0 0 24 24" fill="none">
                                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05.02.01.03.03.04.04 1.14.83 1.93 1.94 1.93 3.41V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/>
                            </svg>
                        </div>
                        <div className="button-content">
                            <span className="role-title">Manager</span>
                            <span className="role-description">Manage your team and projects</span>
                        </div>
                    </button>

                    <button 
                        className="role-button group-manager"
                        onClick={() => navigate('/group-manager-login')}
                    >
                        <div className="icon-wrapper">
                            <svg className="role-icon" viewBox="0 0 24 24" fill="none">
                                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" fill="currentColor"/>
                            </svg>
                        </div>
                        <div className="button-content">
                            <span className="role-title">Group Manager</span>
                            <span className="role-description">Oversee multiple teams and departments</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FrontLogin;