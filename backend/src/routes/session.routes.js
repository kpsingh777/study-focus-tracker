const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth.middleware');
const { startSession, endSession, getSessions } = require('../controller/session.controller');

router.use(protect);

router.post('/start', startSession);
router.put('/:id/end', endSession);
router.get('/', getSessions);

module.exports = router;