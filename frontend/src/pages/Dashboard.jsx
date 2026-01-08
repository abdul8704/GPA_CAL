import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Modal from '../components/Modal';

const Dashboard = () => {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [semesters, setSemesters] = useState([]);
    const [cgpa, setCgpa] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSemId, setSelectedSemId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) navigate('/login');
        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const [semRes, cgpaRes] = await Promise.all([
                axios.get(`${API_URL}/api/academic/semesters`, config),
                axios.get(`${API_URL}/api/academic/cgpa`, config)
            ]);

            setSemesters(semRes.data);
            setCgpa(cgpaRes.data.cgpa);
        } catch (err) {
            console.error(err);
        }
    };

    const confirmDelete = (id) => {
        setSelectedSemId(id);
        setIsModalOpen(true);
    };

    const handleDelete = async () => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`${API_URL}/api/academic/semester/${selectedSemId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchData(); // Refresh data
            setIsModalOpen(false);
        } catch (err) {
            console.error('Failed to delete semester');
        }
    };

    return (
        <div className="page-container">
            <Modal
                isOpen={isModalOpen}
                title="Delete Semester?"
                message="Are you sure you want to delete this semester? This action cannot be undone."
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleDelete}
            />

            <div className="glass-container full-width">
                <h1>Academic Overview</h1>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    marginBottom: '40px',
                    padding: '20px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '16px'
                }}>
                    <span style={{ fontSize: '1rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '2px' }}>Current CGPA</span>
                    <span style={{ fontSize: '4rem', fontWeight: 'bold', margin: '10px 0', textShadow: '0 0 30px rgba(118, 75, 162, 0.5)' }}>
                        {cgpa !== null ? cgpa : '...'}
                    </span>
                    <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                        <Link to="/calculate-gpa">
                            <button style={{ padding: '12px 30px' }}>+ Add Semester</button>
                        </Link>
                        <Link to="/calculate-cgpa">
                            <button className="secondary" style={{ padding: '12px 30px' }}>View Report</button>
                        </Link>
                    </div>
                </div>

                <h3 style={{ textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>Recent History</h3>
                {semesters.length === 0 ? (
                    <div style={{ padding: '40px', textAlign: 'center', opacity: 0.6, border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '10px' }}>
                        No semesters added yet. Start by calculating your GPA!
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginTop: '20px' }}>
                        {semesters.map(sem => (
                            <div key={sem._id} style={{
                                background: 'var(--input-bg)',
                                padding: '20px',
                                borderRadius: '12px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px',
                                transition: 'transform 0.2s',
                                border: '1px solid var(--glass-border)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{sem.semesterName}</span>
                                    <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>{new Date(sem.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '10px' }}>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Credits</div>
                                        <div>{sem.totalCredits}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>GPA</div>
                                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffd700' }}>{sem.gpa}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px', borderTop: '1px solid var(--glass-border)', paddingTop: '10px' }}>
                                    <button
                                        className="icon-btn"
                                        style={{ width: '35px', height: '35px', fontSize: '0.9rem', background: 'rgba(255,255,255,0.1)' }}
                                        onClick={() => navigate('/calculate-gpa', { state: { semester: sem } })}
                                        title="Edit Semester"
                                    >
                                        <FaEdit />
                                    </button>
                                    <button
                                        className="icon-btn"
                                        style={{ width: '35px', height: '35px', fontSize: '0.9rem', background: 'rgba(255,0,0,0.2)', color: '#ff6b6b' }}
                                        onClick={() => confirmDelete(sem._id)}
                                        title="Delete Semester"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
