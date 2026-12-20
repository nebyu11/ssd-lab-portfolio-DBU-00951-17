const DB_PASSWORD = "SuperSecretPassword123!";
// Vulnerable /admin route (SQLi + hardcoded secret)
app.get("/admin", (req, res) => { db.all("SELECT * FROM users WHERE username = '" + req.query.role + "'", (e, r) => res.json(r)); });
