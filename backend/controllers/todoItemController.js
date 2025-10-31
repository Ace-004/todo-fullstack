const express = require('express');
const TodoItem = require('../models/todoItem');

exports.postTodoItem = async (req,res,next)=>{
  console.log('req body',req.body);
  const {task,date} = req.body;
  const todoItem = new TodoItem({
    task:task,
    date:date
  });
  await todoItem.save();
  res.status(201).json(todoItem);
};

exports.getTodoItem = async (req,res,next)=>{
  const todoItems = await TodoItem.find();
  res.status(200).json(todoItems);
};
exports.deleteTodoItem = async (req,res,next)=>{
  const id = req.params.id;
  await TodoItem.findByIdAndDelete(id);
  res.status(200).json({message:`Todo item with id ${id} deleted successfully`});
};

exports.markCompleted = async (req,res,next)=>{
  const id = req.params.id;
  const todoItem = await TodoItem.findById(id);
  if(!todoItem){
    return res.status(404).json({message:`Todo item with id ${id} not found`});
  }else{
    todoItem.completed = true;
    await todoItem.save();
    res.status(200).json(todoItem);
  }
};
