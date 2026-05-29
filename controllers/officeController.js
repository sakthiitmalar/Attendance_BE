const { Office, Attendance } = require("../models");
const getDistance = require("../utils/distance");

const checkIn = async (req, res) => {

  const { userLat, userLon } = req.body;

  const offices = await Office.findAll();

  let nearestOffice = null;

  for (let office of offices) {

    const distance = getDistance(
      userLat,
      userLon,
      office.latitude,
      office.longitude
    );

    if (distance <= office.radius) {
      nearestOffice = office;
      break;
    }
  }

  if (!nearestOffice) {
    return res.json({
      message: "Outside all office areas ❌"
    });
  }

  const existing = await Attendance.findOne({
    where: {
      userId: req.user.id,
      checkOutTime: null
    }
  });

  if (existing) {
    return res.json({ message: "Already Checked In" });
  }

  const attendance = await Attendance.create({
    userId: req.user.id,
    officeId: nearestOffice.id,
    checkInTime: new Date(),
    status: "PRESENT"
  });

  res.json({
    message: "Check-in Success ✅",
    office: nearestOffice.name,
    attendance
  });
};

module.exports = { checkIn };