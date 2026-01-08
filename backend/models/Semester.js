const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
    name: { type: String, default: 'Subject' },
    credit: { type: Number, required: true },
    gradePoint: { type: Number, required: true }
});

const SemesterSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    semesterName: { type: String, default: 'Semester' },
    subjects: [SubjectSchema],
    gpa: { type: Number, default: 0 },
    totalCredits: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Semester', SemesterSchema);
