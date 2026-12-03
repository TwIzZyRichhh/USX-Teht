import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import mediaRouter from '../routes/media-router.js';
import userRouter from '../routes/user-router.js';
import authRouter from '../routes/auth-router.js';
import {notFoundHandler, errorHandler} from '../middlewares/error-handlers.js';

const app = express();
const port = 3000;

// ---------- Security middlewares ----------
// Security headers (CSP, HSTS, X-Content-Type-Options, ...)
app.use(helmet());

// CORS: allow only the listed origin. Set ALLOWED_ORIGIN in .env
// (defaults to a typical Vite dev server)
app.use(
  cors({origin: process.env.ALLOWED_ORIGIN || 'http://localhost:5173'}),
);

// Rate limiting: general limit for the whole API ...
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {error: {message: 'Too many requests, try again later', status: 429}},
  }),
);
// ... and a much stricter one for login (brute-force protection)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {error: {message: 'Too many login attempts, try again later', status: 429}},
});

app.set('view engine', 'pug');
app.set('views', 'src/views');
app.use(express.json({limit: '100kb'}));
app.use('/media', express.static('media'));

// Generated API documentation (npm run apidoc).
// The apidoc page compiles templates in the browser, which needs
// 'unsafe-eval'. The CSP is relaxed only for /docs, the API keeps the strict
// default policy of helmet().
app.use(
  '/docs',
  helmet.contentSecurityPolicy({
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'script-src': ["'self'", "'unsafe-eval'"],
    },
  }),
  express.static('docs'),
);

// ---------- Landing page ----------
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Media Sharing REST API',
    message: 'Available endpoints:',
    endpoints: [
      {method: 'GET', path: '/api/media', info: 'Get all media items'},
      {method: 'GET', path: '/api/media/:id', info: 'Get one media item'},
      {method: 'POST', path: '/api/media', info: 'Add a media item'},
      {method: 'PUT', path: '/api/media/:id', info: 'Modify a media item'},
      {method: 'DELETE', path: '/api/media/:id', info: 'Delete a media item'},
      {method: 'GET', path: '/api/users', info: 'Get all users'},
      {method: 'GET', path: '/api/users/:id', info: 'Get one user'},
      {method: 'POST', path: '/api/users', info: 'Add a user'},
      {method: 'PUT', path: '/api/users/:id', info: 'Modify a user'},
      {method: 'DELETE', path: '/api/users/:id', info: 'Delete a user'},
      {method: 'POST', path: '/api/auth/login', info: 'Login to the API'},
      {method: 'GET', path: '/api/auth/me', info: 'Get authenticated user information'},
    ],
  });
});

// ---------- API routes ----------
app.use('/api/auth/login', loginLimiter);
app.use('/api/auth', authRouter);
app.use('/api/media', mediaRouter);
app.use('/api/users', userRouter);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});