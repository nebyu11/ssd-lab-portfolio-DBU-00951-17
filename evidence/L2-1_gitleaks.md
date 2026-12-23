# L2-1 — Real Pre-Commit Hook Blocking `config.py` (Gitleaks `v8.18.2`)

- **Executed on:** GitHub Actions `ubuntu-latest` ([Run #50677735953](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/actions/runs/50677735953))
- **Artifact:** `l2-precommit-log` -> `l2_precommit.txt`
- **Result:** Commit **BLOCKED** (`exit code: 1`, `RuleID: aws-access-token`, `File: config.py`, `Line: 5`)

```text
$ git commit -m "Add S3 config"
[INFO] Initializing environment for https://github.com/gitleaks/gitleaks.
[INFO] Installing environment for https://github.com/gitleaks/gitleaks.
[INFO] Once installed this environment will be reused.
[INFO] This may take a few minutes...
Detect hardcoded secrets.................................................Failed
- hook id: gitleaks
- exit code: 1

○
    │╲
    │ ○
    ○ ░
    ░    gitleaks

Finding:     ...WS_ACCESS_KEY_ID = "REDACTED
Secret:      REDACTED
RuleID:      aws-access-token
Entropy:     3.684184
File:        config.py
Line:        5
Fingerprint: config.py:aws-access-token:5

8:45PM INF 1 commits scanned.
8:45PM INF scan completed in 4.31ms
8:45PM WRN leaks found: 1
```
