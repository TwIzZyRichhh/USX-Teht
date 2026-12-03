import express from 'express';
import {
  getUsers,
  getUserById,
  postUser,
  putUser,
  deleteUser,
} from '../controllers/user-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const userRouter = express.Router();

// registration is public, everything else requires a valid token
userRouter.route('/').get(authenticateToken, getUsers).post(postUser);
userRouter
  .route('/:id')
  .get(authenticateToken, getUserById)
  .put(authenticateToken, putUser)
  .delete(authenticateToken, deleteUser);

export default userRouter;