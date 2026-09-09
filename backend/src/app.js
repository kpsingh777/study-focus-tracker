const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');
const sessionRoutes = require('./routes/session.routes');
const app = express();

app.use(cors());
app.use(express.json()); // lets us read req.body as JSON
app.use('/api/sessions', sessionRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Task Manager API is running');
});

module.exports = app;