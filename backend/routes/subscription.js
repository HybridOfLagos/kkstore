const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { email } = req.body;
  // Save to DB (MongoDB)
  res.json({ message: `Subscribed with ${email}` });
});

module.exports = router;
