require('dotenv').config()
const express = require('express');
const path = require('path');
const { logger } = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const corsOptions = require('./config/corsOptions');
const connectDB = require('./config/dbConnection')
const mongoose = require('mongoose')
const {logEvents} = require('./middleware/logger')

const app = express();
const port = process.env.PORT || 5000;

// middleware

console.log(process.env.NODE_ENV)

connectDB()
app.use(logger);
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

// routes
app.use('/', express.static(path.join(__dirname, 'public')));
app.use('/', require('./routes/root'));

// 404 handler
app.use((req, res) => {
  res.status(404);
  if (req.accepts('html')) {
    res.sendFile(path.join(__dirname, 'views', '404.html'));
  } else if (req.accepts('json')) {
    res.json({ message: '404 Not Found' }); // fixed typo: res.join → res.json
  } else {
    res.type('txt').send('404 Not Found');
  }
});

// error handler
app.use(errorHandler);
mongoose.connection.once('open',()=>{
    console.log('connected to mongoDB')
    app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
})
mongoose.connection.on('error',err=>{
    console.log(err)
    logEvents(`${err.no}:${err.code}\t${err.syscall}\t${err.hostname}`,'mongoErrorLog.log')

})






