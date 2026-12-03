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

/**
 * @api {get} /api/users List users
 * @apiVersion 1.0.0
 * @apiName GetUsers
 * @apiGroup User
 * @apiPermission token
 *
 * @apiDescription Returns all users. Password hashes are never included.
 *
 * @apiHeader {String} Authorization Bearer token.
 *
 * @apiSuccess {Object[]} users List of users.
 * @apiSuccess {Number} users.user_id Id of the user.
 * @apiSuccess {String} users.username Username of the user.
 * @apiSuccess {String} users.email Email of the user.
 * @apiSuccess {Number} users.user_level_id User level of the user.
 * @apiSuccess {String} users.created_at Creation time of the user.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [
 *       {
 *         "user_id": 1,
 *         "username": "JohnDoe",
 *         "email": "johndoe@example.com",
 *         "user_level_id": 2,
 *         "created_at": "2026-12-03T12:50:15.000Z"
 *       }
 *     ]
 *
 * @apiUse NoTokenError
 * @apiUse InvalidTokenError
 * @apiUse ServerError
 */

/**
 * @api {post} /api/users Register a user
 * @apiVersion 1.0.0
 * @apiName PostUser
 * @apiGroup User
 * @apiPermission all
 *
 * @apiDescription Creates a new user account. The password is hashed with
 * bcrypt before it is stored.
 *
 * @apiBody {String} username Unique username.
 * @apiBody {String} password Password, at least 8 characters.
 * @apiBody {String} email Unique email address.
 *
 * @apiParamExample {json} Request-Example:
 *     {
 *       "username": "johnd",
 *       "password": "examplepass",
 *       "email": "johnd@example.com"
 *     }
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccess {Number} user_id Id of the new user.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 201 Created
 *     {
 *       "message": "New user added",
 *       "user_id": 21
 *     }
 *
 * @apiError (400) BadRequest A field is missing or the password is shorter than 8 characters.
 * @apiError (409) Conflict Username or email is already in use.
 *
 * @apiErrorExample {json} Error-Response (short password):
 *     HTTP/1.1 400 Bad Request
 *     {
 *       "message": "Password must be at least 8 characters long"
 *     }
 * @apiErrorExample {json} Error-Response (duplicate):
 *     HTTP/1.1 409 Conflict
 *     {
 *       "message": "Username or email already in use"
 *     }
 *
 * @apiUse TooManyRequestsError
 * @apiUse ServerError
 */
userRouter.route('/').get(authenticateToken, getUsers).post(postUser);

/**
 * @api {get} /api/users/:id Get a user
 * @apiVersion 1.0.0
 * @apiName GetUserById
 * @apiGroup User
 * @apiPermission token
 *
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id Id of the user.
 *
 * @apiSuccess {Number} user_id Id of the user.
 * @apiSuccess {String} username Username of the user.
 * @apiSuccess {String} email Email of the user.
 * @apiSuccess {Number} user_level_id User level of the user.
 * @apiSuccess {String} created_at Creation time of the user.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "user_id": 1,
 *       "username": "JohnDoe",
 *       "email": "johndoe@example.com",
 *       "user_level_id": 2,
 *       "created_at": "2026-12-03T12:50:15.000Z"
 *     }
 *
 * @apiError (404) NotFound User was not found.
 * @apiErrorExample {json} Error-Response (not found):
 *     HTTP/1.1 404 Not Found
 *     {
 *       "message": "User not found"
 *     }
 *
 * @apiUse NoTokenError
 * @apiUse InvalidTokenError
 * @apiUse ServerError
 */

/**
 * @api {put} /api/users/:id Update a user
 * @apiVersion 1.0.0
 * @apiName PutUser
 * @apiGroup User
 * @apiPermission token
 *
 * @apiDescription Updates username and email. Users can only update their
 * own information.
 *
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id Id of the user (must be the id of the logged in user).
 * @apiBody {String} username New username.
 * @apiBody {String} email New email address.
 *
 * @apiParamExample {json} Request-Example:
 *     {
 *       "username": "johnd2",
 *       "email": "johnd2@example.com"
 *     }
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "User updated"
 *     }
 *
 * @apiError (400) BadRequest Username or email missing.
 * @apiError (403) Forbidden Trying to update another user's information.
 * @apiError (404) NotFound User was not found.
 * @apiError (409) Conflict Username or email is already in use.
 *
 * @apiErrorExample {json} Error-Response (other user):
 *     HTTP/1.1 403 Forbidden
 *     {
 *       "message": "You can only update your own user info"
 *     }
 *
 * @apiUse NoTokenError
 * @apiUse InvalidTokenError
 * @apiUse ServerError
 */

/**
 * @api {delete} /api/users/:id Delete a user
 * @apiVersion 1.0.0
 * @apiName DeleteUser
 * @apiGroup User
 * @apiPermission token
 *
 * @apiDescription Deletes the user account together with the user's media
 * items, comments, likes and ratings. Users can only delete their own account.
 *
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id Id of the user (must be the id of the logged in user).
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "User deleted"
 *     }
 *
 * @apiError (403) Forbidden Trying to delete another user's account.
 * @apiError (404) NotFound User was not found.
 *
 * @apiErrorExample {json} Error-Response (other user):
 *     HTTP/1.1 403 Forbidden
 *     {
 *       "message": "You can only delete your own account"
 *     }
 *
 * @apiUse NoTokenError
 * @apiUse InvalidTokenError
 * @apiUse ServerError
 */
userRouter
  .route('/:id')
  .get(authenticateToken, getUserById)
  .put(authenticateToken, putUser)
  .delete(authenticateToken, deleteUser);

export default userRouter;