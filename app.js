require('dotenv').config();

const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

// Log incoming HTTP requests
app.set('trust proxy', 1);

app.use((req, res, next) => {
    console.log(
        `[HTTP REQUEST] ${new Date().toISOString()} ` +
        `IP: ${req.ip} ` +
        `X-Forwarded-For: ${req.get('x-forwarded-for') || 'none'} ` +
        `Method: ${req.method} ` +
        `URL: ${req.originalUrl} ` +
        `User-Agent: ${req.get('user-agent') || 'unknown'}`
    );

    next();
});


app.use(cors({
    origin: [
        "https://www.rikonik.com",
        "https://turquoise-elk-ltca.squarespace.com"
    ]
}));

const dotenv = require("dotenv");
dotenv.config();

const { engine } = require('express-handlebars');
const bodyParser = require("body-parser");

const PORT = 5050;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, 'public')));

// Handlebars engine WITH helper
app.engine('hbs', engine({
  extname: '.hbs',
  helpers: {
    encode: (str) => encodeURIComponent(str || "")
  }
}));

app.set('view engine', 'hbs');

const routes = require('./server/routes/user');
app.use('/', routes);

app.listen(PORT, () => console.log(`Listening on PORT ${PORT}`));
