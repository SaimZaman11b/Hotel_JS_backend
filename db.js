require('dotenv').config();
const mongoose = require('mongoose');

const url = process.env.DB_LOCAL_URL;
//const url = process.env.DB_ONLINE_URL;

mongoose.connect(url)
    .then(() => {
        console.log('Database connected successfully');
    })
    .catch((err) => {
        console.log('Database connection error:', err);
    });

const db = mongoose.connection;

db.on('disconnected', () => {
    console.log('Database disconnected');
});

module.exports = db;