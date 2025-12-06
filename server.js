const express = require('express');
const bodyParser = require('body-parser');
const dosenController = require('./controllers/dosenController');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use('/dosen', dosenController);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
