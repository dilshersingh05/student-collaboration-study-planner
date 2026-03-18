const express = require('express');
const router = express.Router();
const { createNote, getNotesByGroup } = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createNote);
router.get('/:groupId', protect, getNotesByGroup);

module.exports = router;
