const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const db = new sqlite3.Database(':memory:');
db.run("CREATE TABLE users (id INTEGER, username TEXT)");
// Pre-existing baseline SQLi in /user (ignored by diff-aware PR scan!)
app.get('/user', (req, res) => {
  const userId = req.query.id;
  const query = "SELECT * FROM users WHERE id = " + userId;
  db.all(query, [], (err, rows) => res.json(rows));
});
app.listen(3000);
