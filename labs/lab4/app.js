const express = require("express");
const app = express();
app.get("/calculate", (req, res) => {
  const result = eval(req.query.math);
  res.send(`Result: ${result}`);
});
app.listen(3000);
