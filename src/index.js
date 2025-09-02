
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.get('/time', (req, res) => {
    res.json({ datetime: new Date() });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
