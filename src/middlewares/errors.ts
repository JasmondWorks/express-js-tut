import app from '../app';
import express from 'express';

const router = express.Router();
// Similating an error
router.get('/', (req, res) => {
  throw new Error('Something went wrong!');
});

// Route that uses next(error) for async code
router.get('/async', (req, res, next) => {
  // Simulating an async operation that fails

  setTimeout(() => {
    try {
      // const result = nonExistentFunction(); // This will throw an error
      // res.send(result);
    } catch (error) {
      next(error); // Pass errors to Express error middleware
    }
  }, 100);
});

export const errorRouter = router;
