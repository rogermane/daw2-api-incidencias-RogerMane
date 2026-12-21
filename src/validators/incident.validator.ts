import Joi from 'joi';

export const createIncidentSchema = Joi.object({
  title: Joi.string().trim().required().messages({
    'any.required': 'El campo title es obligatorio',
    'string.base': 'El campo title debe ser un texto',
    'string.empty': 'El título no puede estar vacío',
  }),
  priority: Joi.string().valid('low', 'high').required().messages({
    'any.required': 'El campo priority es obligatoria',
    'any.only': 'El campo priority debe ser low o high',
    'string.base': 'El campo priority debe ser low o high',
  }),
});