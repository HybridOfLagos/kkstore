const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

// Routes
app.use('/menu', require('./routes/menu'));
app.use('/delivery', require('./routes/delivery'));
app.use('/subscribe', require('./routes/subscription'));

app.listen(PORT, () => console.log(`Kericha’s Kitchen running on port ${PORT}`));