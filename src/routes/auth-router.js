import express from 'express';
import {getMe, postLogin} from '../controllers/auth-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const authRouter = express.Router();

/**
 * @api {post} /api/auth/login Login
 * @apiVersion 1.0.0
 * @apiName PostLogin
 * @apiGroup Authentication
 * @apiPermission all
 *
 * @apiDescription Sign in with username and password and get a JWT for
 * the user. Limited to 10 requests per 15 minutes per IP address.
 *
 * @apiBody {String} username Username of the user.
 * @apiBody {String} password Password of the user.
 *
 * @apiParamExample {json} Request-Example:
 *     {
 *       "username": "johnd",
 *       "password": "examplepass"
 *     }
 *
 * @apiSuccess {Number} user_id Id of the user.
 * @apiSuccess {String} username Username of the user.
 * @apiSuccess {String} email Email of the user.
 * @apiSuccess {Number} user_level_id User level of the user.
 * @apiSuccess {String} token JWT for authenticating later requests.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "user_id": 21,
 *       "username": "johnd",
 *       "email": "johnd@example.com",
 *       "user_level_id": 2,
 *       "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoyMX0.abc123"
 *     }
 *
 * @apiError (400) BadRequest Username or password missing.
 * @apiError (401) InvalidCredentials Wrong username or password.
 *
 * @apiErrorExample {json} Error-Response (wrong credentials):
 *     HTTP/1.1 401 Unauthorized
 *     {
 *       "message": "invalid username or password"
 *     }
 * @apiErrorExample {json} Error-Response (missing fields):
 *     HTTP/1.1 400 Bad Request
 *     {
 *       "message": "username and password required"
 *     }
 *
 * @apiUse TooManyRequestsError
 * @apiUse ServerError
 */
authRouter.post('/login', postLogin);

/**
 * @api {get} /api/auth/me Get current user
 * @apiVersion 1.0.0
 * @apiName GetMe
 * @apiGroup Authentication
 * @apiPermission token
 *
 * @apiDescription Returns the user information stored in the token.
 *
 * @apiHeader {String} Authorization Bearer token, e.g. `Bearer eyJhbGci...`
 *
 * @apiSuccess {String} message Always "token ok".
 * @apiSuccess {Object} user User info decoded from the token.
 * @apiSuccess {Number} user.user_id Id of the user.
 * @apiSuccess {String} user.username Username of the user.
 * @apiSuccess {String} user.email Email of the user.
 * @apiSuccess {Number} user.user_level_id User level of the user.
 * @apiSuccess {Number} user.iat Token creation time (Unix timestamp).
 * @apiSuccess {Number} user.exp Token expiration time (Unix timestamp).
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "token ok",
 *       "user": {
 *         "user_id": 21,
 *         "username": "johnd",
 *         "email": "johnd@example.com",
 *         "user_level_id": 2,
 *         "iat": 1701279021,
 *         "exp": 1701365421
 *       }
 *     }
 *
 * @apiUse NoTokenError
 * @apiUse InvalidTokenError
 */
authRouter.get('/me', authenticateToken, getMe);

export default authRouter;