const express = require('express');
const app = express();

const nadadorRouter = require('./routes/nadador');

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use('/', nadadorRouter);

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});