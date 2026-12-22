require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require('express');
const app = express();
const db = require('./db');
const passport = require('./auth');

const bodyParser = require('body-parser');
app.use(bodyParser.json());
        
const LogRequest = (req, resp, next) => {
    console.log(`${new Date().toLocaleString()} Request made to URL : ${req.originalUrl}`);
    next();
}
app.use(LogRequest);

app.use(passport.initialize());
const localauthmiddleware = passport.authenticate('local',{session:false});

app.get('/', (req, resp) => {
    resp.send('Welcome to the API');
});

const personroutes  = require('./routes/personroute');
app.use('/person',/*if needed,localauthmiddleware*/personroutes);

const menuitemsroutes = require('./routes/menuitemRoute');
app.use('/menuitem',menuitemsroutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
});