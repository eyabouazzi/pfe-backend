const express = require('express');
const { protect } = require('../middlewares/auth.middleware');
const router = express.Router();
const { getLogs, getLogByActorId } = require('../controllers/log.controller');

router.get('/', protect, getLogs);
router.get('/:id', protect, getLogByActorId);

module.exports = router;