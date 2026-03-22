const router = require('express').Router();
const Study = require('../models/Study');
const jwt = require('jsonwebtoken');

const SECRET = "secretkey";

// AUTH MIDDLEWARE
function auth(req, res, next) {
    const token = req.headers.authorization;
    if (!token) return res.send("No token");

    try {
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch {
        res.send("Invalid token");
    }
}

// CREATE
router.post('/', auth, async (req, res) => {
    const study = new Study(req.body);
    await study.save();
    res.json(study);
});

// READ
router.get('/', auth, async (req, res) => {
    const data = await Study.find();
    res.json(data);
});

// UPDATE
router.put('/:id', auth, async (req, res) => {
    await Study.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// DELETE
router.delete('/:id', auth, async (req, res) => {
    await Study.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// PLAN
router.get('/plan/:id', auth, async (req, res) => {
    const study = await Study.findById(req.params.id);

    const daysLeft = Math.ceil(
        (new Date(study.examDate) - new Date()) / (1000 * 60 * 60 * 24)
    );

    let plan = "";

    if (study.priority === "High") {
        plan = `🔥 Study daily. ${daysLeft} days left.`;
    } else if (study.priority === "Medium") {
        plan = `📘 Moderate pace. ${daysLeft} days left.`;
    } else {
        plan = `😌 Relaxed study. ${daysLeft} days left.`;
    }

    res.json({ plan });
});

module.exports = router;