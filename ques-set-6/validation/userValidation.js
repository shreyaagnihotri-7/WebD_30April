const Joi = require("joi");

module.exports.userSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required(),
    age: Joi.number().required(),
    phoneNumber: Joi.string().required(),
    gender: Joi.string().required(),
    monthlyIncome: Joi.number().optional(),
    address: Joi.string().optional()
});