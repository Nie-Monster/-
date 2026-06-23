const Joi = require('joi');

// 校验中间件工厂函数
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        code: 400,
        msg: error.details[0].message,
        data: null
      });
    }
    next();
  };
};

// 用户注册校验规则
const userRegisterSchema = Joi.object({
  username: Joi.string().min(3).max(20).required().messages({
    'string.base': '用户名必须是字符串',
    'string.min': '用户名至少3个字符',
    'any.required': '用户名不能为空'
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': '密码至少6位',
    'any.required': '密码不能为空'
  })
});

// 用户登录校验规则
const userLoginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

module.exports = { validate, userRegisterSchema, userLoginSchema };