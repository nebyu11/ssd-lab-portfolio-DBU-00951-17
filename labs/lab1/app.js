const DB_PASSWORD = process.env.DB_PASSWORD;
app.get("/admin", (req, res) => { db.all("SELECT * FROM users WHERE username = ?", [req.query.role], (e, r) => res.json(r)); });
