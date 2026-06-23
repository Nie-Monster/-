const userService = require('../services/userService');
const logger = require('../utils/logger');

// 用户注册接口
const register = async (req, res) => {
  const data = await userService.register(req.body);
  logger.info(`新用户注册：${data.username}`);
  res.json({
    code: 200,
    msg: '注册成功',
    data
  });
};

// 用户登录接口
const login = async (req, res) => {
  const data = await userService.login(req.body);
  logger.info(`用户登录：${data.userInfo.username}`);
  res.json({
    code: 200,
    msg: '登录成功',
    data
  });
};

// 获取分页用户列表（需要登录鉴权）
const getUserList = async (req, res) => {
  const { page = 1, size = 10 } = req.query;
  const data = await userService.getUserPage(Number(page), Number(size));
  res.json({
    code: 200,
    msg: '查询成功',
    data
  });
};

module.exports = { register, login, getUserList };