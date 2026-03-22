const express = require('express');
const app = express();
const port = 3001;

const greetings = { 1: "Привет", 2: "Здравствуйте", 3: "Добрый день", 4: "Hello", 5: "Hi" };

app.get('/greetings/:id', (req, res) => {
    const id = req.params.id;
    if (greetings[id]) { res.json({ id: id, text: greetings[id] }); }
    else { res.status(404).json({ error: "Приветствие не найдено" }); }
});

app.listen(port, () => console.log(`Greeting Service запущен на порту ${port}`));