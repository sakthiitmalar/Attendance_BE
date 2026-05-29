const sequelize = require("../config/db");

// USERS
const getUsers = () => {
  return sequelize.query("SELECT * FROM users");
};

// ATTENDANCE
// const getAttendance = () => {
//   return sequelize.query("SELECT * FROM attendance ORDER BY id DESC");
// };

const getAttendance = () => {
  return sequelize.query("SELECT * FROM attendance");
};

// UPDATE
const updateAttendance = (id, status) => {
  return sequelize.query(
    "UPDATE attendance SET status = ? WHERE id = ?",
    {
      replacements: [status, id]
    }
  );
};

// DELETE
const deleteAttendance = (id) => {
  return sequelize.query(
    "DELETE FROM attendance WHERE id = ?",
    {
      replacements: [id]
    }
  );
};

// ================= UPDATE USER =================
const updateUser = async (id, name, email) => {
  const sql = `
    UPDATE users
    SET name = ?, email = ?
    WHERE id = ?
  `;

  return db.query(sql, [name, email, id]);
};

// ================= DELETE USER =================
// ================= DELETE USER =================
const deleteUser = async (id) => {
  const sql = "DELETE FROM users WHERE id = ?";

  const [result] = await db.query(sql, [id]);

  return result;
};
module.exports = {
  getUsers,
  getAttendance,
  deleteUser,
  updateUser,
  updateAttendance,
  deleteAttendance
};