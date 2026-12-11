# ToIP Governance Metamodel

Editable Spec-up-T sources for two ToIP deliverables approved on 21 December 2021:

| Document | Published PDF | Markdown source | Rendered location after publication |
| --- | --- | --- | --- |
| Governance Metamodel Specification v1.0 | [ToIP PDF](https://www.trustoverip.org/permalink/ToIP-Governance-Metamodel-Specification-V1.0-2021-12-21.pdf) | [spec-body.md](spec/published/v1.0/spec-body.md) (with [front matter](spec/published/v1.0/spec-head.md)) | `/published/v1.0/specification/` |
| Governance Metamodel Specification Companion Guide v1.0 | [ToIP PDF](https://www.trustoverip.org/permalink/ToIP-Governance-Metamodel-Specification-Companion-Guide-V1.0-2021-12-21.pdf) | [companion-guide.md](spec/published/v1.0/companion-guide.md) | `/published/v1.0/companion-guide/` |

The ToIP PDFs and [deliverables page](https://www.trustoverip.org/our-work/deliverables/) remain the approved publication. The markdown and generated HTML are editable transcriptions for review and access; their existence does not approve any subsequent textual change. Page numbers, repeated headers and printed tables of contents are layout artifacts and are omitted from HTML. The figure in the Companion Guide is extracted from the approved PDF.

## Version and approval boundaries

`spec/published/v1.0/` holds the transcription of the approved pair. Do not edit its substantive text for v2. Place real proposed changes in `spec/drafts/v2.0/` when that work begins and configure a distinct `/drafts/v2.0/` render target in `specs.json`. A draft must identify its status in its title and navigation. Do not overwrite the v1 paths or call a draft approved. Publication of any future version and a change to the deliverables page require ToIP's own approval process. The repository's source layout is not the DID or DID URL versioning mechanism described *within* the specification for governance frameworks.

## Build and review

Use Node.js 24, then run `npm ci` and `npm run build:site`. The two outputs are written under `docs/published/v1.0/`; `docs/` is generated and ignored. Open the landing page through a local server or review the two generated `index.html` files. On `main`, the existing workflow builds the site and publishes `docs/` to GitHub Pages. Its deployment does not take place for a PR, so reviewers should use the local build and CI result.

For source comparison, the source PDF SHA-256 values used in this transcription are:

| PDF | SHA-256 |
| --- | --- |
| Specification v1.0 | `e2dbe911e53c9dd7b9451c2a4cef327ae597d6cd9d078d4785070e76392e7fc9` |
| Companion Guide v1.0 | `47ad7e56c6a3d3d4fc9758126c74bd68ee55144b6eea15f2984d9ec723013740` |

Reviewing the markdown against the published PDFs, especially defined-term emphasis, tables, citations, figures, and numbered requirements, remains part of ToIP's acceptance of this format conversion. Corrections to transcription should identify the PDF page and preserve its wording.
