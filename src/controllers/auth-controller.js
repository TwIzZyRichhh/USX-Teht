import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import 'dotenv/config';
import {selectUserByUsername} from '../models/user-model.js';

/**
 * POST /api/auth/login
 * Checks credentials and returns the user info with a JWT
 */
const postLogin = async (req, res) => {
  try {
    const {username, password} = req.body || {};
    if (typeof username !== 'string' || typeof password !== 'string') {
      return res.status(400).json({message: 'username and password required'});
    }
    const dbUser = await selectUserByUsername(username);
    // same message for unknown user and wrong password
    if (!dbUser) {
      return res.status(401).json({message: 'invalid username or password'});
    }
    const match = await bcrypt.compare(password, dbUser.password);
    if (!match) {
      return res.status(401).json({message: 'invalid username or password'});
    }
    // never put the hash in the token or in the response
    const {password: _hash, ...user} = dbUser;
    const token = jwt.sign(user, process.env.JWT_SECRET, {expiresIn: '24h'});
    res.json({...user, token});
  } catch (err) {
    console.error('postLogin', err);
    res.status(500).json({message: 'server error'});
  }
};

/**
 * GET /api/auth/me
 * Returns the user decoded from the token (set by authenticateToken)
 */
const getMe = (req, res) => {
  if (req.user) {
    res.json({message: 'token ok', user: req.user});
  } else {
    res.sendStatus(401);
  }
};

export {postLogin, getMe};