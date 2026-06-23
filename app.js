require('dotenv').config();
require('express-async-errors');
const express = require('express');
const cors = require('cors');
const { errorHandler, notFound } = require('./middlewares/error');
const userRoute = require('./routes/userRoute');
const logger = require('./utils/logger');
const multer = require('multer');
const path = require('path');

// 创建日志文件夹
const fs = require('fs');
if (!fs.existsSync('./logs')) fs.mkdirSync('./logs');
if (!fs.existsSync('./upload')) fs.mkdirSync('./upload');

const app = express();
const PORT = process.env.PORT || 3000;

// 全局中间件
app.use(cors()); // 跨域处理（加分）
app.use(express.json()); // 解析JSON请求体
app.use(express.urlencoded({ extended: true }));

// 文件上传配置（加分功能）
const upload = multer({ dest: path.join(__dirname, 'upload') });
app.post('/upload', upload.single('file'), (req, res) => {
  logger.info(`文件上传成功：${req.file.filename}`);
  res.json({
    code: 200,
    msg: '上传成功',
    data: { file: req.file }
  });
});

// 挂载路由
// 托管web文件夹下所有html静态页面
app.use(express.static(path.join(__dirname, 'web')));
app.use('/api/user', userRoute);

// 全局异常处理
app.use(notFound);
app.use(errorHandler);

// 启动服务
app.listen(PORT, () => {
  logger.info(`项目服务启动成功，监听端口：${PORT}`);
  console.log(`✅ 服务运行地址：http://localhost:${PORT}`);
});