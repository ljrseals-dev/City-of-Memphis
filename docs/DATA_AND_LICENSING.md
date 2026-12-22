# Geographic Data and Licensing Policy

## Non-negotiable rules

- The project's own application code is MIT-licensed.
- A repository-level MIT license does not grant rights to third-party datasets, map tiles, photographs, models, fonts, audio, or other content.
- Never scrape a commercial map or imagery service in violation of its terms.
- Never remove attribution or source metadata.
- Never represent illustrative geometry as surveyed or navigation-grade data.
- Every imported layer must carry provenance before it is shipped.

## Candidate sources for research (not yet integrated)

- OpenStreetMap: review ODbL obligations, attribution requirements, and any derivative database distribution implications.
- City of Memphis and Shelby County open-data portals: record the exact dataset page, publisher, license/terms, retrieval date, update cadence, and coordinate reference system.
- USGS 3DEP / The National Map: verify product-specific public-domain or other terms and retain product metadata.
- Explore Bike Share: use only public datasets or explicitly authorized feeds; document terms and freshness.

These are research leads, not a claim that any dataset has been downloaded or approved.

## Required layer manifest

Each layer must record:
- stable layer ID and human-readable name
- provider and canonical source URL
- retrieval timestamp and source version/etag when available
- license identifier and exact license/terms URL
- attribution text and required display location
- source CRS, target CRS, units, and transformation method
- processing steps and generated output hash
- redistribution permission and restrictions
- validation status and reviewer evidence

A layer with unknown terms or missing attribution must remain excluded from distributable builds.

## Video exports

The recorder captures the rendered canvas. Export metadata must eventually list the geographic layers, visual assets, fonts, audio, and other licensed materials visible or audible in the recording. A recording is not automatically MIT-licensed simply because the recorder source code is MIT-licensed.
