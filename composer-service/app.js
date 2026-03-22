const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

// Ссылки на другие сервисы внутри сети Docker
const GREETING_URL = process.env.GREETING_SERVICE_URL || 'http://localhost:3001';
const USER_URL = process.env.USER_SERVICE_URL || 'http://localhost:3002';

app.get('/hello', async (req, res) => {
    try {
        const userId = req.query.userId || 1;
        const greetingId = req.query.greetingId || 1;

        // Делаем запросы к другим сервисам одновременно
        const [userResponse, greetingResponse] = await Promise.all([
            axios.get(`${USER_URL}/users/${userId}`),
            axios.get(`${GREETING_URL}/greetings/${greetingId}`)
        ]);

        res.json({
            message: `${greetingResponse.data.text}, ${userResponse.data.name}!`,
            user: userResponse.data,
            greeting: greetingResponse.data
        });
    } catch (error) {
        res.status(500).json({ error: "Один из сервисов недоступен" });
    }
});

app.listen(port, () => console.log(`Composer Service запущен на порту ${port}`));