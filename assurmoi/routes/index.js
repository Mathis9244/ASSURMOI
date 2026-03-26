const userRoutes = require('./users');
const authRoutes = require('./auth');

function initRoutes(app) {
    // déclaration des routes par métiers.
    app.use('/user', userRoutes)
    app.use('/', authRoutes)
}

module.exports = initRoutes