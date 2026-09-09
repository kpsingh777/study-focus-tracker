const Session = require('../model/session.model');

// Start a new session
const startSession = async (req, res) => {
  try {
    const session = await Session.create({
      user: req.user.id,
      startTime: new Date(),
    });

    res.status(201).json(session);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// End a session — record when it ended and how much distraction time happened
const endSession = async (req, res) => {
  try {
    const { distractionSeconds } = req.body;

    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: 'Session not found' });

    if (session.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    session.endTime = new Date();
    session.distractionSeconds = distractionSeconds || 0;
    await session.save();

    res.status(200).json(session);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all past sessions for the logged-in user
const getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ user: req.user.id }).sort({ startTime: -1 });
    res.status(200).json(sessions);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { startSession, endSession, getSessions };