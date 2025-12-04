const jwt = require("jsonwebtoken");
const config = require("../config");

async function signToken(payload) {
  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRES_IN
  });
}

async function verifyToken(token) {
  return jwt.verify(token, config.JWT_SECRET);
}

module.exports = { signToken, verifyToken };
