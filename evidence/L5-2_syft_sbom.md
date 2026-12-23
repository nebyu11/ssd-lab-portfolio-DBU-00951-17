# L5-2 — Real Syft CycloneDX SBOM Excerpt (`lodash@4.17.15`)

- **Executed on:** GitHub Actions `ubuntu-latest` + Docker ([Run #50677735953](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/actions/runs/50677735953))
- **Command:** `docker run --rm -v $(pwd):/app anchore/syft:latest packages dir:/app -o cyclonedx-json`
- **Artifact:** `l5-sca-sbom-artifacts` -> `sbom.json` (71 total components)

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.7",
  "componentsTotal": 71,
  "components": [
    {
      "bom-ref": "pkg:npm/lodash@4.17.15?package-id=9d61b0b91adf9787",
      "type": "library",
      "name": "lodash",
      "version": "4.17.15",
      "purl": "pkg:npm/lodash@4.17.15",
      "cpe": "cpe:2.3:a:lodash:lodash:4.17.15:*:*:*:*:node.js:*:*"
    },
    {
      "bom-ref": "pkg:npm/express@4.22.3?package-id=c5d5d729f1865a7b",
      "type": "library",
      "name": "express",
      "version": "4.22.3",
      "purl": "pkg:npm/express@4.22.3",
      "cpe": "cpe:2.3:a:openjsf:express:4.22.3:*:*:*:*:node.js:*:*"
    }
  ]
}
```
