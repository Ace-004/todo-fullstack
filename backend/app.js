// external module
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// const path = require('path');

const app = express();

const DB_PATH='mongodb+srv://ace_007:rraannaa@ace.3kmxheq.mongodb.net/todo?appName=ace';

//local module
// const rootDir = require('./util/path');
const { errorController } = require('./controllers/error');
const todoItemRouter = require('./routes/todoItemRouter');

app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
});

app.use(express.urlencoded({"extended": true}));
app.use(cors());
app.use(express.json());

// app.use(express.static(path.join(rootDir,'public')));

app.use('/api/todo',todoItemRouter);

app.use(errorController);

//  

mongoose.connect(DB_PATH).then(()=>{
  console.log('mongodb connected');
  app.listen(3002,()=>{
  console.log('running at http://localhost:3002'); 
});
}).catch((err)=>{
  console.log('error while connecting to mongo',err);
})
