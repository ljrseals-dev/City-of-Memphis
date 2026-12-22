# MEMPHIS-GOV-01 — GIS Data Governance

All externally sourced geographic data used by Memphis Bike City is governed here: streets, rivers, buildings, parks, and bicycle infrastructure. The repository MIT license covers original application code only, not third-party datasets.

All five initial Memphis candidates are PROVENANCE_PENDING. Redistribution, public distribution, and commercial distribution are PROHIBITED as project controls. Other permissions are UNKNOWN. These are conservative operational controls, not final legal determinations.

Unknown, absent, ambiguous, or conflicting evidence never becomes permission. Public accessibility, API availability, blank copyright metadata, public-record status, or a provider's general policy is insufficient by itself.

Each dataset must identify original provider, canonical source/service URLs, ownership chain, upstream contributors, license/terms, attribution, intended operations, evidence capture time, SHA-256 evidence hash, reviewer, and review timestamp. Archive evidence bytes before recording a verified hash. Never fabricate hashes for URLs or uncaptured pages.

The state machine is in src/gis/governance.ts. Approval is never automatic. An administrator must explicitly approve named operations with reviewer identity, timestamp, valid evidence hash, and complete ownership/license/upstream metadata. Source or license changes require re-review.

Engine, projection, GeoJSON/GeoPackage, rendering, routing, and bicycle controls may proceed using project-created synthetic fixtures. Synthetic geometry must be marked and never represented as authoritative Memphis geography.

Status vocabulary: IMPLEMENTED means code/docs exist; TESTED means command actually passed; VERIFIED means reproducible evidence exists; APPROVED means authorized human decision; INSUFFICIENT_EVIDENCE means evidence cannot establish a claim; NOT RUN means not executed. These statuses are not interchangeable.
