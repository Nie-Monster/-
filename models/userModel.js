const pool = require('../config/db');

// 根据用户名查询用户
const findUserByName = async (username) => {
  const [rows] = await pool.query('SELECT * FROM `user` WHERE username = ?', [username]);
  return rows[0];
};

// 新增用户
const createUser = async (userInfo) => {
  const { username, password } = userInfo;
  const [result] = await pool.query(
    'INSERT INTO `user` (username, password) VALUES (?, ?)',
    [username, password]
  );
  return result.insertId;
};

// 查询所有用户（分页 加分功能）
const getUserList = async (page = 1, size = 10) => {
  const offset = (page - 1) * size;
  const [rows] = await pool.query('SELECT id, username FROM `user` LIMIT ?, ?', [offset, size]);
  const [total] = await pool.query('SELECT COUNT(*) as count FROM `user`');
  return {
    list: rows,
    total: total[0].count,
    page,
    size
  };
};

// 根据id删除用户
const deleteUserById = async (id) => {
  await pool.query('DELETE FROM `user` WHERE id = ?', [id]);
  return true;
};

// 修改用户密码
const updateUserPwd = async (id, newPwd) => {
  await pool.query('UPDATE `user` SET password = ? WHERE id = ?', [newPwd, id]);
  return true;
};

module.exports = {
  findUserByName,
  createUser,
  getUserList,
  deleteUserById,
  updateUserPwd
};