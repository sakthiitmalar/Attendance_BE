const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

// USERS
router.get("/users", adminController.getUsers);
router.put("/users/:id", adminController.updateUser);

router.delete("/users/:id", adminController.deleteUser);
// ATTENDANCE
router.get("/attendance", adminController.getAttendance);

// TEST
router.get("/test", adminController.test);
router.put("/attendance/:id", adminController.updateAttendance);
router.delete("/attendance/:id", adminController.deleteAttendance);

module.exports = router;