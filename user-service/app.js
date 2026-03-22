const express = require('express');
const db = require('./database');
const app = express();
const port = 3002;

app.get('/users/:id', (req, res) => {
    db.get("SELECT id, name FROM users WHERE id = ?", [req.params.id], (err, row) => {
        if (row) res.json(row);
        else res.status(404).json({ error: "Пользователь не найден" });
    });
});

app.listen(port, () => console.log(`User Service запущен на порту ${port}`));