const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth.middleware');
const { createTask, getTasks, updateTask, deleteTask } = require('../controller/task.controller');

router.use(protect); // every route below this requires a valid token

router.post('/', createTask);
router.get('/', getTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;