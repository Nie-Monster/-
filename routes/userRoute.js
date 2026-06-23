const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userCtrl');
const { validate, userRegisterSchema, userLoginSchema } = require('../middlewares/validate');
const auth = require('../middlewares/auth');

// POST 注册
router.post('/register', validate(userRegisterSchema), userCtrl.register);
// POST 登录
router.post('/login', validate(userLoginSchema), userCtrl.login);
// GET 查询用户列表（需要登录鉴权）
router.get('/list', auth, userCtrl.getUserList);

module.exports = router;