# L5-1 — Real Trivy Filesystem Scan (`package-lock.json` — `lodash@4.17.15`)

- **Executed on:** GitHub Actions `ubuntu-latest` + Docker ([Run #50677735953](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/actions/runs/50677735953))
- **Image:** `aquasec/trivy:latest fs --severity HIGH,CRITICAL /app`
- **Artifact:** `l5-sca-sbom-artifacts` -> `l5_trivy_fs.txt`

```text
$ docker run --rm -v $(pwd):/app aquasec/trivy:latest fs /app
Unable to find image 'aquasec/trivy:latest' locally
latest: Pulling from aquasec/trivy
80797454ceb7: Pulling fs layer
82ef52dae778: Pulling fs layer
7b229517ed22: Pulling fs layer
7bf7b88f0919: Pulling fs layer
80797454ceb7: Download complete
7b229517ed22: Download complete
82ef52dae778: Download complete
44136fa355b3: Already exists
7bf7b88f0919: Download complete
27bf9a932b2a: Download complete
084a5154a399: Download complete
7b229517ed22: Pull complete
82ef52dae778: Pull complete
80797454ceb7: Pull complete
7bf7b88f0919: Pull complete
Digest: sha256:6c905f47039ccead7e05e9c452b9a880e02d5a410d7eb6b70fa71fd9f7f54a36
Status: Downloaded newer image for aquasec/trivy:latest
2026-12-20T20:45:39Z	INFO	[vulndb] Need to update DB
2026-12-20T20:45:39Z	INFO	[vulndb] Downloading vulnerability DB...
2026-12-20T20:45:39Z	INFO	[vulndb] Downloading artifact...	repo="mirror.gcr.io/aquasec/trivy-db:2"
2026-12-20T20:45:46Z	INFO	[vulndb] Artifact successfully downloaded	repo="mirror.gcr.io/aquasec/trivy-db:2"
2026-12-20T20:45:46Z	INFO	[vuln] Vulnerability scanning is enabled
2026-12-20T20:45:46Z	INFO	[secret] Secret scanning is enabled
2026-12-20T20:45:46Z	INFO	[secret] If your scanning is slow, please try '--scanners vuln' to disable secret scanning
2026-12-20T20:45:46Z	INFO	[secret] Please see https://trivy.dev/docs/v0.77/guide/scanner/secret#recommendation for faster secret detection
2026-12-20T20:45:46Z	INFO	[npm] Run "npm install" to collect the license information of packages	dir="node_modules"
2026-12-20T20:45:46Z	INFO	Number of language-specific files	num=1
2026-12-20T20:45:46Z	INFO	[npm] Detecting vulnerabilities...

Report Summary

┌───────────────────┬──────┬─────────────────┬─────────┐
│      Target       │ Type │ Vulnerabilities │ Secrets │
├───────────────────┼──────┼─────────────────┼─────────┤
│ package-lock.json │ npm  │        4        │    -    │
└───────────────────┴──────┴─────────────────┴─────────┘
Legend:
- '-': Not scanned
- '0': Clean (no security findings detected)


package-lock.json (npm)
=======================
Total: 4 (HIGH: 4, CRITICAL: 0)

┌─────────┬────────────────┬──────────┬────────┬───────────────────┬───────────────┬──────────────────────────────────────────────────────────────┐
│ Library │ Vulnerability  │ Severity │ Status │ Installed Version │ Fixed Version │                            Title                             │
├─────────┼────────────────┼──────────┼────────┼───────────────────┼───────────────┼──────────────────────────────────────────────────────────────┤
│ lodash  │ CVE-2020-8203  │ HIGH     │ fixed  │ 4.17.15           │ 4.17.19       │ nodejs-lodash: prototype pollution in zipObjectDeep function │
│         │                │          │        │                   │               │ https://avd.aquasec.com/nvd/cve-2020-8203                    │
│         ├────────────────┤          │        │                   ├───────────────┼──────────────────────────────────────────────────────────────┤
│         │ CVE-2021-23337 │          │        │                   │ 4.17.21       │ nodejs-lodash: command injection via template                │
│         │                │          │        │                   │               │ https://avd.aquasec.com/nvd/cve-2021-23337                   │
│         ├────────────────┤          │        │                   ├───────────────┼──────────────────────────────────────────────────────────────┤
│         │ CVE-2026-4800  │          │        │                   │ 4.18.0        │ lodash: lodash: Arbitrary code execution via untrusted input │
│         │                │          │        │                   │               │ in template imports                                          │
│         │                │          │        │                   │               │ https://avd.aquasec.com/nvd/cve-2026-4800                    │
│         ├────────────────┤          │        │                   ├───────────────┼──────────────────────────────────────────────────────────────┤
│         │ NSWG-ECO-516   │          │        │                   │ >=4.17.19     │ Allocation of Resources Without Limits or Throttling         │
│         │                │          │        │                   │               │ https://www.npmjs.com/advisories/1523                        │
└─────────┴────────────────┴──────────┴────────┴───────────────────┴───────────────┴──────────────────────────────────────────────────────────────┘
```
