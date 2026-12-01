import express from 'express';
import {
  apiKeys,
  authenticateApiKey,
  authenticateJWT,
  isAuthenticated,
} from './middlewares/authenticate';
import { sendSuccessResponse } from './utils/response';
import { OAuthUser, User } from './types/user';
import { createUserSchema, getUserSchema } from './validations/user';
import { validate } from './middlewares/validator.middleware';

const router = express.Router();

// router.use(authenticateJWT);

async function fetchData(): Promise<User> {
  return new Promise((resolve, reject) => {
    // reject(new AppError('Data failed to fetch'));

    resolve({ id: '1', username: 'jasmond' });
  });
}

router.get(
  '/user',
  validate({ schema: getUserSchema, source: 'query' }),
  async (_req, res, next) => {
    try {
      const data = await fetchData();

      sendSuccessResponse<User>(res, {
        message: 'Successfully fetched users',
        data,
      });
    } catch (error) {
      next(error);
    }
  }
);

// POST route that uses JSON middleware
router.post('/users', validate({ schema: createUserSchema, source: 'body' }), (req, res) => {
  res.status(201).json({ message: 'User created successfully', user: req.body });
});

// Protected route
router.get('/profile', isAuthenticated, (req, res) => {
  sendSuccessResponse<OAuthUser>(res, {
    message: 'Profile successfully fetched',
    data: req.user as OAuthUser,
  });
});

router.get('/data', authenticateApiKey, (req, res) => {
  res.json({
    message: 'Access granted',
    client: req.apiKeys!.key,
    timestamp: new Date().toISOString(),
  });
});

// Route to generate a new API key (protected by admin auth in real apps)
router.post('/keys', (req, res) => {
  const { owner, permissions } = req.body;
  const apiKey = generateApiKey(); // Implement your key generation logic
  const newApiKeyDetails = { key: apiKey, owner, permissions };
  apiKeys.push(newApiKeyDetails);

  sendSuccessResponse(res, {
    message: 'Successfully generated api key',
    data: newApiKeyDetails,
  });
});

// Route to generate a new API key (protected by admin auth in real apps)
router.get('/keys', (_req, res) => {
  sendSuccessResponse(res, { data: apiKeys });
});
// Helper function to generate API keys
function generateApiKey() {
  return [...Array(32)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
}

export const apiRouter = router;
