import {validationResult} from 'express-validator';

/**
 * Forwards requests that matched no route to the error handler
 */
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

/**
 * Default error handler, sends errors as JSON
 */
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) {
    console.error(err); // full details only in the server log
  }
  // do not reveal internal error messages of server errors to the client
  const message = status >= 500 ? 'Internal server error' : err.message;
  res.status(status).json({error: {message, status}});
};

/**
 * Checks express-validator results and forwards a 400 error if any failed
 */
const validationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors
      .array()
      .map((error) => `${error.path}: ${error.msg}`)
      .join(', ');
    const error = new Error(messages);
    error.status = 400;
    return next(error);
  }
  next();
};

export {notFoundHandler, errorHandler, validationErrors};