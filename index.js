const express = require('express');
const app = express();
const mongoose = require('mongoose');
const staticRouter = require('./Routes/static');
const dynamicRouter = require('./Routes/dynamic');
const port = 8000;
const path = require('path');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.set('view engine', 'ejs');
app.set('views', path.resolve('./Views'));

mongoose.connect('mongodb://localhost:27017/seeree_mongodb_june')
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });

app.use('/', staticRouter);

app.use('/api', dynamicRouter)

app.listen(port, () => {
    console.log(`Server is running on port ${ port }`);
});