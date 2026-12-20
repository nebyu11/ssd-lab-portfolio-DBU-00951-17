const DB_PASSWORD = "SuperSecretPassword123!";
app.get("/admin", (req, res) => { db.all("SELECT * FROM users WHERE username = '" + req.query.role + "'", (e, r) => res.json(r)); });
