const { checkSchema, validationResult } = require('express-validator')

async function validateUsername(req, res, next) {
    await checkSchema({
        username: { notEmpty: true }
    }).run(req);

    const errors = validationResult(req);
    if (errors.isEmpty()) return next();

    return res.status(400).json({
        message: "missing username",
        errors: errors.array()
    });
}

module.exports = {
    validateUsername
}