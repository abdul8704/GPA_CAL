import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';

const CGPACalculator = () => {
    const [data, setData] = useState({ cgpa: 0, semestersCount: 0, totalCredits: 0 });
    const [semesters, setSemesters] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) navigate('/login');

        const fetchData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const cgpaRes = await axios.get(`${API_URL}/api/academic/cgpa`, config);
                const semRes = await axios.get(`${API_URL}/api/academic/semesters`, config);
                setData(cgpaRes.data);
                setSemesters(semRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [navigate]);

    return (
        <div className="page-container">
            <Link to="/dashboard" style={{ marginBottom: '20px', display: 'inline-block' }}>&larr; Back to Dashboard</Link>

            <div className="glass-container full-width">
                <h1>CGPA Report</h1>
                <div style={{ textAlign: 'center', fontSize: '3rem', fontWeight: 'bold', margin: '30px 0', textShadow: '0 0 20px rgba(255,255,255,0.5)' }}>
                    {data.cgpa}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '30px', opacity: 0.8 }}>
                    <span>Total Semesters: {data.semestersCount}</span>
                    <span>Total Credits: {data.totalCredits}</span>
                </div>

                <h3>Semester Breakdown</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.3)' }}>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Semester</th>
                            <th style={{ padding: '10px', textAlign: 'center' }}>Credits</th>
                            <th style={{ padding: '10px', textAlign: 'right' }}>GPA</th>
                        </tr>
                    </thead>
                    <tbody>
                        {semesters.map(sem => (
                            <tr key={sem._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                <td style={{ padding: '10px' }}>{sem.semesterName}</td>
                                <td style={{ padding: '10px', textAlign: 'center' }}>{sem.totalCredits}</td>
                                <td style={{ padding: '10px', textAlign: 'right', fontWeight: 'bold' }}>{sem.gpa}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CGPACalculator;
