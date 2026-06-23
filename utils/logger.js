const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    // 控制台输出日志
    new winston.transports.Console(),
    // 保存错误日志文件
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    // 保存全部访问日志
    new winston.transports.File({ filename: 'logs/all.log' }),
  ],
});

module.exports = logger;