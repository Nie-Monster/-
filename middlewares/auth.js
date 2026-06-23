const jwt = require('jsonwebtoken');
require('dotenv').config();

const auth = (req, res, next) => {
  // 从请求头获取token
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ code: 401, msg: '未登录，请先登录', data: null });
  }

  try {
    // 校验token
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    // 挂载用户信息到请求
    req.user = decode;
    next();
  } catch (err) {
    return res.status(401).json({ code: 401, msg: 'Token失效，请重新登录', data: null });
  }
};

module.exports = auth;