const Joi = require('joi');

const passwordSchema = Joi.string().min(12).custom((value, helpers) => (
  Buffer.byteLength(value, 'utf8') <= 72 ? value : helpers.error('string.max', { limit: 72 })
));

const createUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().email().required(),
  password: passwordSchema.required(),
  role: Joi.string().valid('super_admin', 'admin', 'client').default('client'),
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  email: Joi.string().trim().email(),
  role: Joi.string().valid('super_admin', 'admin', 'client'),
  isActive: Joi.boolean(),
})
  .min(1)
  .messages({ 'object.min': 'Debes enviar al menos un campo para actualizar.' });

module.exports = {
  createUserSchema,
  updateUserSchema,
  passwordSchema,
};