const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// 用户注册业务
const register = async (userInfo) => {
  const { username, password } = userInfo;
  // 判断用户名是否已存在
  const existUser = await userModel.findUserByName(username);
  if (existUser) throw new Error('用户名已被注册');
  // 密码加密
  const salt = bcrypt.genSaltSync(10);
  const hashPwd = bcrypt.hashSync(password, salt);
  // 存入数据库
  const userId = await userModel.createUser({ username, password: hashPwd });
  return { userId, username };
};

// 用户登录业务
const login = async (userInfo) => {
  const { username, password } = userInfo;
  // 查询用户
  const user = await userModel.findUserByName(username);
  if (!user) throw new Error('用户名不存在');
  // 比对密码
  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) throw new Error('密码错误');
  // 生成JWT Token
  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES }
  );
  return { token, userInfo: { id: user.id, username: user.username } };
};

// 获取用户分页列表
const getUserPage = async (page, size) => {
  return await userModel.getUserList(page, size);
};

module.exports = { register, login, getUserPage };