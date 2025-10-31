const express = require('express');
const todoItemRouter = express.Router();
const todoItemController = require('../controllers/todoItemController');

// Create a new todo item
todoItemRouter.post('/',todoItemController.postTodoItem);
todoItemRouter.get('/',todoItemController.getTodoItem);
todoItemRouter.delete('/:id',todoItemController.deleteTodoItem);
todoItemRouter.put('/:id/completed',todoItemController.markCompleted);

module.exports = todoItemRouter;