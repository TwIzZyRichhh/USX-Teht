import express from 'express';
import {
  getMedia,
  getMediaById,
  putMedia,
  deleteMedia,
} from '../controllers/media-controller.js';
import {authenticateToken} from '../middlewares/authentication.js';

const mediaRouter = express.Router();

// reading media is public, modifying requires a valid token
mediaRouter.route('/').get(getMedia);
mediaRouter
  .route('/:id')
  .get(getMediaById)
  .put(authenticateToken, putMedia)
  .delete(authenticateToken, deleteMedia);

export default mediaRouter;