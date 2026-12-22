const Joi = require("joi");

const registerSchema  = Joi.object({
    username: Joi.string().trim().required().messages({
        "string.empty": "Username is required",
        "any.required": "Username is required"
    }),
    email: Joi.string().trim().email().required().messages({
        "string.email": "Invalid email format",
        "any.required": "Email is required"
    }),
    password: Joi.string().min(8).required().messages({
        "string.min": "Password must be at least 8 characters",
        "any.required": "Password is required"
    })
});


const loginSchema = Joi.object({
    email: Joi.string().trim().email().required(),
    password: Joi.string().required()
});

const updateSchema = Joi.object({
    email: Joi.string().trim().email().required(),
    password: Joi.string().min(8).required(),
    username: Joi.string().trim().required()
});

const getProfileSchema = Joi.object({
    email: Joi.string().trim().email().required(),
    password: Joi.string().required()
});

// Validation Middleware
const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        next();
    };
};

const validateRegister = validate(registerSchema);
const validateLogin = validate(loginSchema);
const validateUpdate = validate(updateSchema);
const validateGetProfile = validate(getProfileSchema);



module.exports = { validateRegister, validateLogin, validateUpdate, validateGetProfile };