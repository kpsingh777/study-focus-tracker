const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
  },
  distractionSeconds: {
    type: Number,
    default: 0, // how many seconds were spent on Instagram during this session
  },
}, { timestamps: true });

module.exports = mongoose.model('Session', sessionSchema);