const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Office = sequelize.define("Office", {
  name: DataTypes.STRING,
  latitude: DataTypes.FLOAT,
  longitude: DataTypes.FLOAT,
  radius: {
    type: DataTypes.FLOAT,
    defaultValue: 0.5
  }
});

module.exports = Office;