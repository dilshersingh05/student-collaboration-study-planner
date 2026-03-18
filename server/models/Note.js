const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please add a note title'],
    },
    content: {
      type: String,
      required: [true, 'Please add note content'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
