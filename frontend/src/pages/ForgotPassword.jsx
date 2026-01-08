import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError(''); setMessage('');
        try {
            const res = await axios.post(`${API_URL}/api/auth/forgot-password`, { email });
            setMessage(res.data.message);
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to send OTP');
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setError(''); setMessage('');
        try {
            const res = await axios.post(`${API_URL}/api/auth/verify-otp`, { email, otp });
            setMessage(res.data.message);
            setToken(res.data.token); // Store the token received from the backend
            setStep(3);
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid OTP');
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError(''); setMessage('');
        try {
            const res = await axios.post(`${API_URL}/api/auth/reset-password`, { token, newPassword });
            alert(res.data.message);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to reset password');
        }
    };

    return (
        <div className="glass-container">
            <h2>Reset Password</h2>
            {error && <div className="error-msg">{error}</div>}
            {message && <div style={{ color: 'lime', textAlign: 'center', marginBottom: '15px' }}>{message}</div>}

            {step === 1 && (
                <form onSubmit={handleSendOTP}>
                    <p style={{ textAlign: 'center' }}>Enter your email to receive an OTP.</p>
                    <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required />
                    <button type="submit">Send OTP</button>
                    <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <Link to="/login">Back to Login</Link>
                    </p>
                </form>
            )}

            {step === 2 && (
                <form onSubmit={handleVerifyOTP}>
                    <p style={{ textAlign: 'center' }}>Enter the 6-digit OTP sent to {email}</p>
                    <input type="text" placeholder="Enter OTP" value={otp} onChange={e => setOtp(e.target.value)} required />
                    <button type="submit">Verify OTP</button>
                    <button type="button" className="secondary" style={{ marginTop: '10px', width: '100%' }} onClick={() => setStep(1)}>Change Email</button>
                </form>
            )}

            {step === 3 && (
                <form onSubmit={handleResetPassword}>
                    <p style={{ textAlign: 'center' }}>Set your new password</p>
                    <input type="password" placeholder="New Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
                    <button type="submit">Reset Password</button>
                </form>
            )}
        </div>
    );
};

export default ForgotPassword;
