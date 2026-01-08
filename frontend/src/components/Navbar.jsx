import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { FaSun, FaMoon, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem('user'));
    const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname);
    const isLoggedIn = !!user && !!localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar-fixed">
            <div className="nav-logo">
                <Link to={isLoggedIn ? "/dashboard" : "/login"}>
                    GPA<span style={{ color: '#667eea' }}>Calc</span>
                </Link>
            </div>

            <div className="nav-actions">
                <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
                    {theme === 'dark' ? <FaSun /> : <FaMoon />}
                </button>

                {!isAuthPage && isLoggedIn && (
                    <>
                        <div className="user-info">
                            <FaUserCircle className="user-icon" />
                            <span className="user-name">{user.name}</span>
                        </div>
                        <button className="icon-btn logout" onClick={handleLogout} title="Logout">
                            <FaSignOutAlt />
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
