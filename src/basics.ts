import { Request, Response } from 'express';
import express from 'express';

const router = express.Router();

router.use((req, res, next) => {
  console.log('Basics router middleware');

  next();
});

// Route params: parameters within the main part of the route/url
router.get('/users/:userId/books/:bookId', (req: Request, res: Response) =>
  res.status(200).json({
    userId: req.params.userId,
    bookId: req.params.bookId,
  })
);

// Query params: parameters within the query part of the route (after the question mark)
router.get(
  '/search',
  (req: Request<{}, {}, {}, { q: string; category: string }>, res: Response) => {
    const { q, category } = req.query;

    res.status(200).json({
      status: 'success',
      searchQuery: q,
      category,
    });
  }
);

export const basicsRouter = router;
