const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint to log credentials
app.post("/log", (req, res) => {
  const { email, password } = req.body;
  const logEntry = `[${new Date().toISOString()}] Email: ${email}, Password: ${password}\n`;
  fs.appendFile("credentials.txt", logEntry, (err) => {
    if (err) console.error("Error writing to file:", err);
  });
  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
