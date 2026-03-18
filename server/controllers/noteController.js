const Note = require('../models/Note');
const Group = require('../models/Group');

// Create a note in a group
const createNote = async (req, res) => {
  try {
    const { groupId, title, content } = req.body;

    // Verify group exists
    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    // Check if user is a member
    const isMember = group.members.some(
      (member) => member.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: 'You must be a group member to add notes' });
    }

    const note = await Note.create({
      groupId,
      userId: req.user._id,
      title,
      content,
    });

    const populatedNote = await Note.findById(note._id).populate('userId', 'name email');
    res.status(201).json(populatedNote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get notes for a group
const getNotesByGroup = async (req, res) => {
  try {
    const notes = await Note.find({ groupId: req.params.groupId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createNote, getNotesByGroup };
