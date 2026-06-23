const logger = require('../utils/logger');

// 全局统一错误处理
const errorHandler = (err, req, res, next) => {
  // 记录错误日志
  logger.error(`接口错误：${req.method} ${req.url}`, { msg: err.message, stack: err.stack });
  
  // 统一返回格式
  res.status(err.statusCode || 500).json({
    code: err.statusCode || 500,
    msg: err.message || '服务器内部错误',
    data: null
  });
};

// 404接口不存在处理
const notFound = (req, res, next) => {
  const err = new Error('接口地址不存在');
  err.statusCode = 404;
  next(err);
};

module.exports = { errorHandler, notFound };