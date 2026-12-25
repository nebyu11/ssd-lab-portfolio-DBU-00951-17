const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();
const db = new sqlite3.Database(":memory:");
db.run("CREATE TABLE users (id INTEGER, username TEXT)");
app.get("/user", (req, res) => {
  const userId = req.query.id;
  const query = "SELECT * FROM users WHERE id = " + userId;
  db.all(query, [], (err, rows) => res.json(rows));
});
// NEW route added in PR diff (should be ONLY finding!)
app.get("/admin", (req, res) => {
  const role = req.query.role;
  const query = "SELECT * FROM users WHERE username = '" + role + "'";
  db.all(query, [], (err, rows) => res.json(rows));
});
app.listen(3000);
