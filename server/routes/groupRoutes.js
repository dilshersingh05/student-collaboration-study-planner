const express = require('express');
const router = express.Router();
const { createGroup, getGroups, joinGroup, getGroupById } = require('../controllers/groupController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getGroups).post(protect, createGroup);
router.route('/:id').get(protect, getGroupById);
router.route('/:id/join').put(protect, joinGroup);

module.exports = router;
