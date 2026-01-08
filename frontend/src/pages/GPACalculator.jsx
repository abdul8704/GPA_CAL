import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';

const GPACalculator = () => {
    const location = useLocation();
    const [semesterName, setSemesterName] = useState('');
    const [subjects, setSubjects] = useState([{ name: '', credit: '', gradePoint: '' }]);
    const [previewGpa, setPreviewGpa] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [editId, setEditId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (location.state && location.state.semester) {
            const { _id, semesterName, subjects } = location.state.semester;
            setSemesterName(semesterName);
            setSubjects(subjects);
            setEditMode(true);
            setEditId(_id);
        }
    }, [location]);

    const addSubject = () => {
        setSubjects([...subjects, { name: '', credit: '', gradePoint: '' }]);
    };

    const removeSubject = (index) => {
        const newSubjects = [...subjects];
        newSubjects.splice(index, 1);
        setSubjects(newSubjects);
    };

    const handleChange = (index, field, value) => {
        const newSubjects = [...subjects];
        newSubjects[index][field] = value;
        setSubjects(newSubjects);
        // Reset preview if changed
        setPreviewGpa(null);
    };

    const calculatePreview = () => {
        let totalCredits = 0;
        let totalPoints = 0;
        let valid = true;
        subjects.forEach(sub => {
            if (!sub.credit || !sub.gradePoint) valid = false;
            totalCredits += parseFloat(sub.credit || 0);
            totalPoints += parseFloat(sub.credit || 0) * parseFloat(sub.gradePoint || 0);
        });

        if (totalCredits === 0) setPreviewGpa(0);
        else setPreviewGpa((totalPoints / totalCredits).toFixed(3));
    };

    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem('token');
            // Filter empty rows
            const validSubjects = subjects.filter(s => s.credit && s.gradePoint);
            if (validSubjects.length === 0) return alert('Please add at least one subject');

            const payload = { semesterName, subjects: validSubjects };
            const headers = { Authorization: `Bearer ${token}` };

            if (editMode) {
                await axios.put(`${API_URL}/api/academic/semester/${editId}`, payload, { headers });
            } else {
                await axios.post(`${API_URL}/api/academic/semester`, payload, { headers });
            }
            navigate('/dashboard');
        } catch (err) {
            alert('Failed to save semester');
            console.error(err);
        }
    };

    return (
        <div className="page-container">
            <Link to="/dashboard" style={{ marginBottom: '20px', display: 'inline-block' }}>&larr; Back to Dashboard</Link>
            <div className="glass-container full-width">
                <h1>{editMode ? 'Edit Semester GPA' : 'Calculate New GPA'}</h1>
                <div className="input-group" style={{ marginBottom: '20px' }}>
                    <label>Semester Name</label>
                    <input
                        type="text"
                        placeholder="e.g. Fall 2024"
                        value={semesterName}
                        onChange={e => setSemesterName(e.target.value)}
                        style={{ fontSize: '1.2rem', fontWeight: 'bold' }}
                    />
                </div>

                <div style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '10px' }}>
                    {subjects.map((sub, index) => (
                        <div key={index} className="subject-row">
                            <div className="input-group" style={{ flex: 2 }}>
                                <label>Subject Name</label>
                                <input
                                    type="text"
                                    placeholder="Subject (Optional)"
                                    value={sub.name}
                                    onChange={e => handleChange(index, 'name', e.target.value)}
                                />
                            </div>
                            <div className="input-group" style={{ flex: 1 }}>
                                <label>Credit</label>
                                <input
                                    type="number"
                                    placeholder="Cr"
                                    value={sub.credit}
                                    onChange={e => handleChange(index, 'credit', e.target.value)}
                                />
                            </div>
                            <div className="input-group" style={{ flex: 1 }}>
                                <label>Grade Point</label>
                                <input
                                    type="number"
                                    placeholder="GP"
                                    value={sub.gradePoint}
                                    onChange={e => handleChange(index, 'gradePoint', e.target.value)}
                                />
                            </div>
                            {subjects.length > 1 && (
                                <button
                                    className="secondary"
                                    onClick={() => removeSubject(index)}
                                    style={{ padding: '0', width: '45px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderColor: '#ff6b6b', color: '#ff6b6b' }}
                                    title="Remove Subject"
                                >
                                    X
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    <button className="secondary" onClick={addSubject}>+ Add Subject</button>
                    <button className="secondary" onClick={calculatePreview}>Calculate Preview</button>
                    <button onClick={handleSubmit}>{editMode ? 'Update Semester' : 'Save to Profile'}</button>
                </div>

                {previewGpa !== null && (
                    <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                        Calculated GPA: {previewGpa}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GPACalculator;
