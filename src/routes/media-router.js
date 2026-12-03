import express from 'express';
import {
  getMedia,
  getMediaById,
  putMedia,
  deleteMedia,
} from '../controllers/media-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const mediaRouter = express.Router();

/**
 * @api {get} /api/media List media items
 * @apiVersion 1.0.0
 * @apiName GetMedia
 * @apiGroup Media
 * @apiPermission all
 *
 * @apiDescription Returns all media items.
 *
 * @apiSuccess {Object[]} media List of media items.
 * @apiSuccess {Number} media.media_id Id of the media item.
 * @apiSuccess {Number} media.user_id Id of the user who owns the item.
 * @apiSuccess {String} media.filename Name of the file.
 * @apiSuccess {Number} media.filesize Size of the file in bytes.
 * @apiSuccess {String} media.media_type MIME type of the file.
 * @apiSuccess {String} media.title Title of the item.
 * @apiSuccess {String} media.description Description of the item (can be null).
 * @apiSuccess {String} media.created_at Creation time of the item.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [
 *       {
 *         "media_id": 1,
 *         "user_id": 1,
 *         "filename": "sunset.jpg",
 *         "filesize": 1024,
 *         "media_type": "image/jpeg",
 *         "title": "Sunset",
 *         "description": "A beautiful sunset",
 *         "created_at": "2026-12-03T12:50:15.000Z"
 *       }
 *     ]
 *
 * @apiUse ServerError
 */
mediaRouter.route('/').get(getMedia);

/**
 * @api {get} /api/media/:id Get a media item
 * @apiVersion 1.0.0
 * @apiName GetMediaById
 * @apiGroup Media
 * @apiPermission all
 *
 * @apiParam {Number} id Id of the media item.
 *
 * @apiSuccess {Number} media_id Id of the media item.
 * @apiSuccess {Number} user_id Id of the user who owns the item.
 * @apiSuccess {String} filename Name of the file.
 * @apiSuccess {Number} filesize Size of the file in bytes.
 * @apiSuccess {String} media_type MIME type of the file.
 * @apiSuccess {String} title Title of the item.
 * @apiSuccess {String} description Description of the item (can be null).
 * @apiSuccess {String} created_at Creation time of the item.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "media_id": 1,
 *       "user_id": 1,
 *       "filename": "sunset.jpg",
 *       "filesize": 1024,
 *       "media_type": "image/jpeg",
 *       "title": "Sunset",
 *       "description": "A beautiful sunset",
 *       "created_at": "2026-12-03T12:50:15.000Z"
 *     }
 *
 * @apiError (404) NotFound Media item was not found.
 * @apiErrorExample {json} Error-Response (not found):
 *     HTTP/1.1 404 Not Found
 *     {
 *       "message": "Media item not found"
 *     }
 *
 * @apiUse ServerError
 */

/**
 * @api {put} /api/media/:id Update a media item
 * @apiVersion 1.0.0
 * @apiName PutMedia
 * @apiGroup Media
 * @apiPermission token
 *
 * @apiDescription Updates the title and description of a media item. Only
 * the owner of the item can update it.
 *
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id Id of the media item.
 * @apiBody {String} title New title.
 * @apiBody {String} [description] New description (optional).
 *
 * @apiParamExample {json} Request-Example:
 *     {
 *       "title": "Sunset at the beach",
 *       "description": "Taken in July"
 *     }
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "Media item updated"
 *     }
 *
 * @apiError (400) BadRequest Title is missing.
 * @apiError (404) NotFound Media item was not found or you are not the owner.
 *
 * @apiErrorExample {json} Error-Response (not found or not owner):
 *     HTTP/1.1 404 Not Found
 *     {
 *       "message": "Media item not found or you are not the owner"
 *     }
 *
 * @apiUse NoTokenError
 * @apiUse InvalidTokenError
 * @apiUse ServerError
 */

/**
 * @api {delete} /api/media/:id Delete a media item
 * @apiVersion 1.0.0
 * @apiName DeleteMedia
 * @apiGroup Media
 * @apiPermission token
 *
 * @apiDescription Deletes a media item together with its comments, likes,
 * ratings and tags. Only the owner of the item can delete it.
 *
 * @apiHeader {String} Authorization Bearer token.
 * @apiParam {Number} id Id of the media item.
 *
 * @apiSuccess {String} message Confirmation message.
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "Media item deleted"
 *     }
 *
 * @apiError (404) NotFound Media item was not found or you are not the owner.
 * @apiErrorExample {json} Error-Response (not found or not owner):
 *     HTTP/1.1 404 Not Found
 *     {
 *       "message": "Media item not found or you are not the owner"
 *     }
 *
 * @apiUse NoTokenError
 * @apiUse InvalidTokenError
 * @apiUse ServerError
 */
mediaRouter
  .route('/:id')
  .get(getMediaById)
  .put(authenticateToken, putMedia)
  .delete(authenticateToken, deleteMedia);

export default mediaRouter;