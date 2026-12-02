const jwt = require('jsonwebtoken')
const User = require('../models/User')

const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) return next()

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const usuario = await User.findById(decoded.id)

    if (usuario) req.usuario = usuario
  } catch (error) {
    // Token ausente, inválido o expirado: se continúa como visitante.
  }

  next()
}

module.exports = optionalAuth
