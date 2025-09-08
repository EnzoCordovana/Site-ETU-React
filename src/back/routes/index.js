import express from 'express';
import liensRoute from './liens.js';
import profsRoute from './profs.js';
import logicielsRoute from './logiciels.js';

const router = express.Router();

router.use('/logiciels', logicielsRoute);
router.use('/profs', profsRoute);
router.use('/liens', liensRoute);

export default router;