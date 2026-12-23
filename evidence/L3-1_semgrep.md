# L3-1 — Real Pre-Commit Hook Blocking SQLi (Semgrep `--error`)

- **Executed on:** GitHub Actions `ubuntu-latest` ([Run #50678868805](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/actions/runs/50678868805))
- **Artifact:** `l3-precommit-fail-log` -> `l3_precommit_fail.txt`
- **Result:** Commit **BLOCKED** (`exit code: 1`, CWE-89 SQL Injection)

```text
$ git commit -m "Add user route"
Semgrep SAST (--config=sqli.yml --error).................................Failed
- hook id: semgrep
- exit code: 1

┌─────────────┐
│ Scan Status │
└─────────────┘
  Scanning 1 file tracked by git with 1 Code rule:
  Scanning 1 file.
                  
                  
┌────────────────┐
│ 1 Code Finding │
└────────────────┘
          
    app.js
   ❯❯❱ javascript.express.security.audit.sqlite-sqli-string-concat
          ❰❰ Blocking ❱❱
          Potential SQL Injection (CWE-89): untrusted input is concatenated directly into a SQL query passed
          to db.all(). This merges the SQL control plane and data plane. Use parameterized queries (?).     
                                                                                                            
            8┆ const query = "SELECT * FROM users WHERE id = " + userId;
            9┆ db.all(query, [], (err, rows) => res.json(rows));

                
                
┌──────────────┐
│ Scan Summary │
└──────────────┘
✅ Scan completed successfully.
 • Findings: 1 (1 blocking)
 • Rules run: 1
 • Targets scanned: 1
 • Parsed lines: ~100.0%
 • No ignore information available
Ran 1 rule on 1 file: 1 finding.
```
