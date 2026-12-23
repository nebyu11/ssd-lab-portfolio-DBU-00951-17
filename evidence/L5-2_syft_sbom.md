# L5-2 — Real Syft CycloneDX SBOM Excerpt (`lodash@4.17.15`)

- **Executed on:** GitHub Actions `ubuntu-latest` + Docker ([Run #50677735953](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/actions/runs/50677735953))
- **Image:** `anchore/syft:latest packages dir:/app -o cyclonedx-json`
- **Artifact:** `l5-sca-sbom-artifacts` -> `sbom.json` (71 total components)

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.7",
  "componentsTotal": 71,
  "excerpt": [
    {
      "bom-ref": "pkg:npm/express@4.22.3?package-id=c5d5d729f1865a7b",
      "type": "library",
      "name": "express",
      "version": "4.22.3",
      "licenses": [
        {
          "license": {
            "id": "MIT"
          }
        }
      ],
      "cpe": "cpe:2.3:a:openjsf:express:4.22.3:*:*:*:*:node.js:*:*",
      "purl": "pkg:npm/express@4.22.3",
      "properties": [
        {
          "name": "syft:package:foundBy",
          "value": "javascript-lock-cataloger"
        },
        {
          "name": "syft:package:language",
          "value": "javascript"
        },
        {
          "name": "syft:package:type",
          "value": "npm"
        },
        {
          "name": "syft:package:metadataType",
          "value": "javascript-npm-package-lock-entry"
        },
        {
          "name": "syft:location:0:path",
          "value": "/package-lock.json"
        }
      ]
    },
    {
      "bom-ref": "pkg:npm/lodash@4.17.15?package-id=9d61b0b91adf9787",
      "type": "library",
      "name": "lodash",
      "version": "4.17.15",
      "licenses": [
        {
          "license": {
            "id": "MIT"
          }
        }
      ],
      "cpe": "cpe:2.3:a:lodash:lodash:4.17.15:*:*:*:*:node.js:*:*",
      "purl": "pkg:npm/lodash@4.17.15",
      "properties": [
        {
          "name": "syft:package:foundBy",
          "value": "javascript-lock-cataloger"
        },
        {
          "name": "syft:package:language",
          "value": "javascript"
        },
        {
          "name": "syft:package:type",
          "value": "npm"
        },
        {
          "name": "syft:package:metadataType",
          "value": "javascript-npm-package-lock-entry"
        },
        {
          "name": "syft:location:0:path",
          "value": "/package-lock.json"
        }
      ]
    }
  ]
}
```
