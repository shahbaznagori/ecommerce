const mongoose = require('mongoose');
const express = require('express');
const routes = require('./app.route');
const app = express();  

app.use(express.json());
app.use('/api', routes);
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({ 
        success: false,
        status: err.status || 500,
        message: err.message || 'Internal Server Error',
    });
});

mongoose.connect('mongodb://localhost:27017/ecom')
.then(() => {
    console.log("MongoDB connected");
})
.catch(err => {
    console.error("MongoDB connection error:", err);
});


module.exports = app;