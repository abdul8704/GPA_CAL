import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Modal = ({ isOpen, onClose, onConfirm, title, message }) => {
    if (!isOpen) return null;
    const { theme } = useTheme();

    return (
        <div className="modal-overlay">
            <div className={`modal-content glass-container ${theme}`}>
                <h2>{title}</h2>
                <p>{message}</p>
                <div className="modal-actions">
                    <button className="secondary" onClick={onClose}>Cancel</button>
                    <button className="danger-btn" onClick={onConfirm}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
