import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import axios from 'axios';
const API_URL = "http://localhost:5000/users";
const Login = ({ setIsLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
const handleLogin = async (e) => { 
    e.preventDefault();
    setError('');
    if (!email || !password) {
        setError('Please fill in all fields.');
        return;
    }
    try {
        const response = await axios.post(`${API_URL}/login`, { 
            email: email, 
            password: password 
        });
        const result = response.data;
        if (result.success) {
            setIsLogin(true);
            localStorage.setItem("userId", response.data.userId);
            navigate("/");
        } else {
            setError(result.message);
        }
    } catch (err) {
        if (err.response && err.response.data) {
            setError(err.response.data.message);
        } else {
            setError("Something went wrong. Please try again.");
        }
        console.log("Login Error:", err);
    }
};

    return (
        <div className="login-wrapper">
            <div>
                <div className="login-card">

                    <div className="login-header">
                        <div className="login-avatar">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                        <h2>Welcome back</h2>
                        <p>Sign in to your account</p>
                    </div>
                    {error && (
                        <div className="login-error">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            {error}
                        </div>
                    )}
                    <form className="login-form" onSubmit={handleLogin}>

                        <div>
                            <label className="form-label" htmlFor="email">Email address</label>
                            <div className="login-input-wrapper">
                                <span className="login-input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                </span>
                                <input
                                    id="email"
                                    type="email"
                                    className="form-control"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="form-label" htmlFor="password">Password</label>
                            <div className="login-input-wrapper">
                                <span className="login-input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                </span>
                                <input
                                    id="password"
                                    type="password"
                                    className="form-control"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-forgot">
                            <a href="#">Forgot password?</a>
                        </div>

                        <button type="submit" className="btn btn-primary login-submit">
                            Sign in
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="login-divider">
                        <hr />
                        <span>Don't have an account?</span>
                        <hr />
                    </div>

                    <button
                        className="btn btn-light login-register"
                        onClick={() => navigate('/register')}
                    >
                        Create an account
                    </button>
                </div>

                <p className="login-footer">
                    By signing in you agree to our Terms & Privacy Policy
                </p>
            </div>
        </div>
    );
};

export default Login;