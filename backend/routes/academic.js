const express = require('express');
const router = express.Router();
const Semester = require('../models/Semester');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');
    // Allow 'Bearer <token>' or just '<token>'
    const actualToken = token && token.startsWith('Bearer ') ? token.split(' ')[1] : token;

    if (!actualToken) return res.status(401).json({ error: 'Access denied' });
    try {
        const verified = jwt.verify(actualToken, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).json({ error: 'Invalid token' });
    }
};

// Add Semester (Calculate GPA)
router.post('/semester', verifyToken, async (req, res) => {
    try {
        const { semesterName, subjects } = req.body;
        // subjects: [{ name, credit, gradePoint }]
        
        let totalCredits = 0;
        let totalPoints = 0;

        subjects.forEach(sub => {
            const cred = parseFloat(sub.credit);
            const gp = parseFloat(sub.gradePoint);
            totalCredits += cred;
            totalPoints += cred * gp;
        });

        const gpa = totalCredits === 0 ? 0 : (totalPoints / totalCredits);

        const newSemester = new Semester({
            userId: req.user.id,
            semesterName: semesterName || 'Semester',
            subjects,
            gpa: parseFloat(gpa.toFixed(3)),
            totalCredits
        });

        await newSemester.save();
        res.status(201).json(newSemester);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Semesters
router.get('/semesters', verifyToken, async (req, res) => {
    try {
        const semesters = await Semester.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(semesters);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Calculate CGPA
router.get('/cgpa', verifyToken, async (req, res) => {
    try {
        const semesters = await Semester.find({ userId: req.user.id });
        let totalSemCredits = 0;
        let weightedSum = 0;

        semesters.forEach(sem => {
            totalSemCredits += sem.totalCredits;
            weightedSum += sem.gpa * sem.totalCredits;
        });

        const cgpa = totalSemCredits === 0 ? 0 : (weightedSum / totalSemCredits).toFixed(2);
        res.json({ cgpa: parseFloat(cgpa), semestersCount: semesters.length, totalCredits: totalSemCredits });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update Semester
router.put('/semester/:id', verifyToken, async (req, res) => {
    try {
        const { semesterName, subjects } = req.body;
        
        let totalCredits = 0;
        let totalPoints = 0;

        subjects.forEach(sub => {
            const cred = parseFloat(sub.credit);
            const gp = parseFloat(sub.gradePoint);
            totalCredits += cred;
            totalPoints += cred * gp;
        });

        const gpa = totalCredits === 0 ? 0 : (totalPoints / totalCredits);

        const updatedSemester = await Semester.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            {
                semesterName,
                subjects,
                gpa: parseFloat(gpa.toFixed(3)),
                totalCredits
            },
            { new: true }
        );

        if (!updatedSemester) return res.status(404).json({ error: 'Semester not found' });
        res.json(updatedSemester);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete Semester
router.delete('/semester/:id', verifyToken, async (req, res) => {
    try {
        const deletedSemester = await Semester.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
        if (!deletedSemester) return res.status(404).json({ error: 'Semester not found' });
        res.json({ message: 'Semester deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
