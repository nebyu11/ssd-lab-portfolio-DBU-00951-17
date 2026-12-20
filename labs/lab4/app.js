const express = require("express");
const math = require("mathjs");
const app = express();
app.get("/calculate", (req, res) => {
  try {
    const result = math.evaluate(req.query.math);
    res.send(`Result: ${result}`);
  } catch (e) {
    res.status(400).send("Invalid expression");
  }
});
app.listen(3000);
