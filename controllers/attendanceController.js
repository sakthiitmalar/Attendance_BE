const Attendance = require("../models/Attendance");
const getDistance = require("../utils/distance");
require("dotenv").config();



// 🔥 MARK ATTENDANCE (POST)
exports.markAttendance = async (req, res) => {
  try {
    const { user_id, latitude, longitude } = req.body;

    await Attendance.create({
      user_id,
      latitude,
      longitude,
      date: new Date(),
      status: "Present"
    });

    res.json({ success: true, message: "Marked" });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};


// 🔥 GET ALL ATTENDANCE (NEW)
exports.getAttendance = async (req, res) => {
  try {
    const data = await Attendance.findAll();

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};