import express, { Request, Response, NextFunction } from 'express';
import { checkSchema, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { logError } from '../middleware/logger';
import { getReports, resolveReport, pinThread, unpinThread } from '../controllers/adminController';

const router = express.Router();

// Middleware to handle validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /admin/reports - List all reports
router.get('/reports', verifyAdminToken, async (req: Request, res: Response) => {
  try {
    const reports = await getReports();
    res.status(200).json(reports);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /admin/reports/:id/resolve - Resolve a report
router.post('/reports/:id/resolve', verifyAdminToken, checkSchema({
  id: {
    in: ['params'],
    isUUID: true,
    errorMessage: 'Invalid report ID'
  }
}), handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await resolveReport(id);
    res.status(200).json({ message: 'Report resolved successfully' });
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /admin/threads/:id/pin - Pin a thread
router.post('/threads/:id/pin', verifyAdminToken, checkSchema({
  id: {
    in: ['params'],
    isUUID: true,
    errorMessage: 'Invalid thread ID'
  }
}), handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await pinThread(id);
    res.status(200).json({ message: 'Thread pinned successfully' });
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /admin/threads/:id/unpin - Unpin a thread
router.post('/threads/:id/unpin', verifyAdminToken, checkSchema({
  id: {
    in: ['params'],
    isUUID: true,
    errorMessage: 'Invalid thread ID'
  }
}), handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await unpinThread(id);
    res.status(200).json({ message: 'Thread unpinned successfully' });
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;