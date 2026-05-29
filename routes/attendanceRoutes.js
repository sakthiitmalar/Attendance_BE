const express = require("express");
const router = express.Router();

const att = require("../controllers/attendanceController");

// 🔥 MARK attendance
router.post("/mark", att.markAttendance);

// 🔥 GET all attendance
router.get("/", att.getAttendance);

module.exports = router;