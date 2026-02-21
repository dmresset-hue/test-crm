const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');
const { HttpError } = require('../utils/http');
const { createTokenPair } = require('../services/tokenService');

async function register(req, res) {
  const { fullName, email, password, role, phone } = req.body;

  const existing = await userModel.findByEmail(email.toLowerCase());
  if (existing) {
    throw new HttpError(409, 'Email already registered');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await userModel.create({
    fullName,
    email: email.toLowerCase(),
    passwordHash,
    role,
    phone
  });

  const tokens = createTokenPair(user);

  res.status(201).json({
    data: {
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
        phone: user.phone
      },
      tokens
    }
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findByEmail(email.toLowerCase());
  if (!user || !user.is_active) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const passwordValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordValid) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const tokens = createTokenPair(user);

  res.status(200).json({
    data: {
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
        phone: user.phone
      },
      tokens
    }
  });
}

module.exports = {
  register,
  login
};
