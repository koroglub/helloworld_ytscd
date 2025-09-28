const express = require("express");
const app = express();
const port = 8000;

app.get("/hello", (req, res) => {
  res.send("Merhaba Bahar ??");
});

app.listen(port, () => {
  console.log(`Server çalýþýyor: http://localhost:${port}`);
});
