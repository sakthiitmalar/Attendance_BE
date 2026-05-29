const adminModel = require("../models/adminModel");


// ================= USERS =================
const getUsers = async (req, res) => {
  try {
    const data = await adminModel.getUsers();

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};


// ================= ATTENDANCE =================
const getAttendance = async (req, res) => {
  try {
    const data = await adminModel.getAttendance();

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};


// ================= UPDATE USER =================
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    await adminModel.updateUser(id, name, email);

    res.json({
      success: true,
      message: "User updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};


// ================= DELETE USER =================
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    await adminModel.deleteUser(id);

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};


// ================= UPDATE ATTENDANCE =================
const updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await adminModel.updateAttendance(id, status);

    res.json({
      success: true,
      message: "Attendance updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};


// ================= DELETE ATTENDANCE =================
const deleteAttendance = async (req, res) => {
  try {
    const { id } = req.params;

    await adminModel.deleteAttendance(id);

    res.json({
      success: true,
      message: "Attendance deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};


// ================= TEST =================
const test = (req, res) => {
  res.json({
    message: "Admin API working",
  });
};


module.exports = {
  getUsers,
  getAttendance,
  updateUser,
  deleteUser,
  updateAttendance,
  deleteAttendance,
  test,
};