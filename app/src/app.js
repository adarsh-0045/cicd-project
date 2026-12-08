const express = require('express');

const app = express();
const unused = 42;
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to my CI/CD project',
        version: process.env.APP_VERSION || 'dev'
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok'
    });
});

module.exports = app;