const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Attendance = sequelize.define("Attendance", {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("Present", "Absent", "Leave", "Late"),
    allowNull: false
  },
  latitude: DataTypes.DOUBLE,
  longitude: DataTypes.DOUBLE
}, {
  tableName: "attendance",
  timestamps: false
});

module.exports = Attendance;