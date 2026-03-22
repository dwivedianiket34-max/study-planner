const mongoose = require('mongoose');

const StudySchema = new mongoose.Schema({
    subject: String,
    topic: String,
    examDate: Date,
    priority: String,
    progress: Number
});

module.exports = mongoose.model('Study', StudySchema);