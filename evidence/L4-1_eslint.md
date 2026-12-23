# L4-1 — Real ESLint Security Failure (`no-eval`, PR #7)

- **Executed on:** GitHub Actions `ubuntu-latest` ([Run #50677971817](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/actions/runs/50677971817) | [PR #7](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/pull/7))
- **Tools:** `eslint@8.56.0` + `eslint-plugin-security@1.7.1` (`npx eslint . --max-warnings=0`)
- **Result:** Job **FAILED** (`exit code 1`, `no-eval` error on `eval()`)

```text
$ npm install eslint@8.56.0 eslint-plugin-security@1.7.1 --no-audit --no-fund
$ npx eslint . --max-warnings=0

added 102 packages in 3s

/home/runner/work/ssd-lab-portfolio-DBU-00951-17/ssd-lab-portfolio-DBU-00951-17/labs/lab4/app.js
##[warning]  4:18  warning  eval with argument of type MemberExpression  security/detect-eval-with-expression
##[error]  4:18  error    eval can be harmful                          no-eval

✖ 2 problems (1 error, 1 warning)

##[error]Process completed with exit code 1.
```
