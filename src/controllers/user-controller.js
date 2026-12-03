import bcrypt from 'bcryptjs';
import {
  listAllUsers,
  findUserById,
  addUser,
  updateUser,
  removeUser,
} from '../models/user-model.js';

const getUsers = async (req, res) => {
  const result = await listAllUsers();
  if (result.error) {
    return res.status(500).json({message: 'Internal server error'});
  }
  res.json(result);
};

const getUserById = async (req, res) => {
  const user = await findUserById(req.params.id);
  if (!user) {
    return res.status(404).json({message: 'User not found'});
  }
  if (user.error) {
    return res.status(500).json({message: 'Internal server error'});
  }
  res.json(user);
};

const postUser = async (req, res) => {
  const {username, password, email} = req.body || {};
  if (!username || !password || !email) {
    return res.status(400).json({message: 'Missing required fields'});
  }
  if (typeof password !== 'string' || password.length < 8) {
    return res
      .status(400)
      .json({message: 'Password must be at least 8 characters long'});
  }
  // hash the password, never store the plain text
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const result = await addUser({username, password: hashedPassword, email});
  if (result.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({message: 'Username or email already in use'});
  }
  if (result.error) {
    return res.status(500).json({message: 'Internal server error'});
  }
  res.status(201).json({message: 'New user added', user_id: result.user_id});
};

const putUser = async (req, res) => {
  // authorization: users can update only their own info
  if (Number(req.params.id) !== req.user.user_id) {
    return res.status(403).json({message: 'You can only update your own user info'});
  }
  const {username, email} = req.body || {};
  if (!username || !email) {
    return res.status(400).json({message: 'Username and email are required'});
  }
  const result = await updateUser(req.params.id, {username, email});
  if (result.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({message: 'Username or email already in use'});
  }
  if (result.error) {
    return res.status(500).json({message: 'Internal server error'});
  }
  if (result.affectedRows === 0) {
    return res.status(404).json({message: 'User not found'});
  }
  res.json({message: 'User updated'});
};

const deleteUser = async (req, res) => {
  // authorization: users can delete only their own account
  if (Number(req.params.id) !== req.user.user_id) {
    return res.status(403).json({message: 'You can only delete your own account'});
  }
  const result = await removeUser(req.params.id);
  if (result.error) {
    return res.status(500).json({message: 'Internal server error'});
  }
  if (result.affectedRows === 0) {
    return res.status(404).json({message: 'User not found'});
  }
  res.json({message: 'User deleted'});
};

export {getUsers, getUserById, postUser, putUser, deleteUser};