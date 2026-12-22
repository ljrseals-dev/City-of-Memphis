# MEMPHIS-02 — GIS Source Qualification Record

**Project:** City of Memphis bicycle-first 3D reconstruction  
**Work order:** MEM-WO-01 — geographic data acquisition and source qualification  
**Research date:** 2026-12-21  
**Branch:** `apple-cider/memphis-02-city-reconstruction`  
**Research baseline:** `b406c5740ca9ca3efaf47b5270891c4d206ca4fb`  
**Disposition:** PARTIAL — authoritative candidate services identified; dataset-level reuse/redistribution terms, feature counts, complete dictionaries, and bounded sample validation remain open.

This document records source metadata visible from provider portals and ArcGIS REST layer descriptions. It does not claim that any GIS data was downloaded, transformed, committed, or approved for redistribution.

## 1. Existing application and data boundary

The inspected baseline is a Vite + TypeScript + Three.js browser application. `src/main.ts` constructs an illustrative local scene with a rectangular river surface, regular street grid, procedural buildings, simplified bridge, and landmark labels. Its own comment explicitly says the scene is illustrative and not surveyed GIS geometry.

The existing app has no GIS ingestion module, geographic coordinate transform, imported city dataset, or GIS fixture test suite in the inspected baseline. The existing README correctly warns that the current scene must not be used for navigation or safety decisions.

**Do not treat existing geometry as source data.** Replace it incrementally only after each incoming layer passes provenance, license, CRS, geometry, and sample-validation gates.

## 2. Candidate source register

| Layer | Provider / exact endpoint | Geometry and CRS evidence | Freshness / count | License and attribution disposition |
|---|---|---|---|---|
| Existing and programmed bicycle facilities | City of Memphis Data Hub; [FeatureServer layer 0](https://services2.arcgis.com/saWmpKJIUAjyyNVc/arcgis/rest/services/Bike_Facilities_Existing_and_Programmed/FeatureServer/0) | Polyline; WKID 102100 / EPSG:3857; service units are projected meters. Fields include `FID`, `facility_n`, `begin_`, `end_`, `facility_c`, `status`, `route_id`, `miles`, `priority`, `yr_constr`, `fund_sourc`. | Service metadata reports data edit date 2025-05-08. A secondary catalog reports 2025-12-04; discrepancy unresolved. Feature count NOT RUN. Max record count 2,000 per query. | City open-data policy evidence supports free reuse for datasets actually published through the portal and requests source citation, but exact dataset item terms/metadata were not captured. CONDITIONAL HOLD pending exact item/license evidence and field-domain validation. |
| Streets / centerlines | City of Memphis GIS; [Common_Services_PROD MapServer layer 17](https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/17) | Polyline; ArcGIS WKID 102736 / latest WKID 2274; layer units inherited from service are feet. Fields include segment IDs, street name/type, address ranges, speed limit, one-way, lanes, elevation, source/editor/date metadata. | Service metadata exposes max record count 2,000 and pagination support. Feature count NOT RUN. Layer update cadence and most recent edit not established. | Copyright text is blank in layer metadata. Blank copyright is not a license. HOLD pending City confirmation of redistribution/derivative use and attribution. |
| City boundary | City of Memphis GIS; [Common_Services_PROD MapServer layer 7](https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/7) | Polygon; WKID 102736 / latest WKID 2274; service units feet. | Feature count NOT RUN. | Copyright text is blank. HOLD pending terms and attribution. |
| Mississippi River polygon | City of Memphis GIS; [Common_Services_PROD MapServer layer 24](https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/24) | Polygon; WKID 102736 / latest WKID 2274; feet. Description says it represents the river along the Shelby County boundary and was digitized from 1:2,400 USGS topographic quadrangles; source is attributed in the description to David Walker by EnSafe. | Feature count NOT RUN. The description does not establish current shoreline/bank accuracy or acquisition date. | Copyright text is blank and source description names third-party provenance. HOLD; obtain City/EnSafe rights and currency confirmation before redistribution or derived geometry release. |
| Building footprints | City of Memphis GIS; [Common_Services_PROD MapServer layer 28](https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/28) | Polygon; WKID 102736 / latest WKID 2274; feet. Attributes include `BLDGID`, `TOPELEV_M`, `BASEELEV_M`, `HGT_AGL`, `AVGHT_F`, `MINHT_F`, `MAXHT_F`, `AREA_F2`, roof type and dimensions. | Layer description states 1 m nominal pulse spacing and LiDAR acquisition date 2011-12-01; footprint extraction covers 560 square miles in Shelby County. Feature count NOT RUN. | Description cites Woolpert extraction and USGS contract/task references; copyright text is “n/a”. This is not a license grant. HOLD pending provider confirmation of reuse rights, especially derived 3D geometry. |
| Parks and open space polygons | City of Memphis GIS; [Common_Services_PROD MapServer layer 32](https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/32) | Polygon; WKID 102736 / latest WKID 2274; feet. Fields include `NAME`, `Jursdictn`, `area_sqft`, `Acres`; jurisdictions include Memphis, Shelby County, municipalities, State, and private. | Feature count NOT RUN. Update cadence not established. | Copyright text is blank. Do not infer public ownership from park classification. HOLD pending source and attribution confirmation. |
| Regional bicycle/pedestrian plan | Memphis MPO; [Memphis Regional Pedestrian and Bicycle Greenprint Plan](https://www.memphismpo.org/plans-studies/multi-modal/bicycle-and-pedestrian-planning/memphis-regional-pedestrian-and-bicycle) | Planning document, not a live GIS facility layer. Tri-state regional scope. | Adopted by the MPO Transportation Policy Board on 2025-02-27. | Use as planning context and cite the MPO. Do not copy plan maps, illustrations, or other embedded assets into the product without confirming their terms. |
| OpenStreetMap (optional supplemental source) | [OpenStreetMap](https://www.openstreetmap.org/) | OSM data is commonly distributed in geographic coordinates; extract-specific CRS and schema must be recorded. | Extract date, region, feature counts, and replication/update cadence NOT RUN. | ODbL 1.0 applies to the database; attribution and share-alike obligations require legal review for the intended use and distribution. Not approved for import yet. |
| USGS National Map / 3DEP (optional elevation source) | [USGS National Map data delivery](https://www.usgs.gov/the-national-map-data-delivery) | Product-specific raster/point-cloud formats and coordinate systems vary. | No product selected; no retrieval or feature count. | Product-specific metadata and terms must be reviewed. Do not assume every third-party item surfaced through a portal is USGS-owned/public domain. Not approved for import yet. |

## 3. Policy evidence and limits

The City of Memphis Open Data Policy (Executive Order dated 2018-02-01) is indexed by the Sunlight Foundation Open Data Policy Hub:

- https://opendatapolicyhub.sunlightfoundation.com/collection/memphis-tn-2018-02-01/
- The policy states that datasets placed on the City's open-data portal are available without registration or license requirement.
- It states that the City will license Open Data it publishes for free reuse and requests citation using the City of Memphis Open Data Program, dataset name, access date, and website address.
- It requires material changes to be noted and recognizes protected information and other legal restrictions.

The policy text is useful evidence, but it is not a substitute for a dataset-specific record. The Data Hub landing page identifies the portal but did not expose a readable dataset license field in this research pass. Several GIS service layers are not proven to be individual Data Hub Open Data datasets. Consequently, **do not generalize the portal policy to every GIS REST layer**.

Suggested City attribution format where the dataset is confirmed to be covered:

> City of Memphis, Open Data Program, [Dataset Name], accessed [YYYY-MM-DD], [canonical dataset URL]. Material changes: [description].

For every non-City provider, retain its own required attribution and license. Keep unresolved layers out of distributable builds.

## 4. Coordinate reference system findings

Two incompatible projected coordinate systems are present in the candidate sources:

1. Bicycle facilities: WKID 102100 / EPSG:3857 (Web Mercator), with coordinates in meters.
2. City Streets, City Boundary, Mississippi River, Buildings, and Parks layers: ArcGIS WKID 102736 / latest WKID 2274, reported by the service in feet. EPSG:2274 is NAD83 / Tennessee (US survey feet).

The renderer must not pass raw coordinates directly into Three.js. Proposed pipeline, subject to a control-point test:

1. Preserve the exact source WKID and original source coordinates in import metadata.
2. Transform all approved layers to EPSG:2274 using a documented PROJ-compatible transformation and explicit datum operation.
3. Choose and record a downtown local origin in the same projected CRS.
4. Subtract that origin and convert US survey feet to meters using the exact factor 1200/3937.
5. Map local east/north/up axes to the renderer's documented world axes.
6. Preserve original geometry and transformation metadata; never overwrite source coordinates.
7. Verify known control points and river/street alignment before enabling city data.

Do not use a Web Mercator-to-local transform based only on approximate latitude scaling. Confirm the exact WKID/latestWKID interpretation and datum operation against authoritative CRS metadata during MEM-WO-02.

## 5. Bicycle facility classification gate

The bicycle layer contains a `status` field and facility-type fields, but this pass did not obtain a complete authoritative coded-value dictionary or inspect the actual feature records. Therefore:

- Do not map raw status values to “existing”, “programmed”, “funded”, “proposed”, or “under construction” by guessing.
- Preserve raw values verbatim.
- Treat every feature with unknown or null status as `unverified`.
- Require the City publisher's data dictionary or written clarification before converting values to user-facing classes.
- Record whether each feature is a lane, protected lane, shared-use path, trail, shoulder, or other facility only when the authoritative source supports that distinction.

The MPO Greenprint Plan is regional planning context; a proposed line in a plan is not proof that a facility is built or open.

## 6. Required next evidence before MEM-WO-01 can be VERIFIED

- [ ] Capture the exact Data Hub item page and dataset-level license/terms for each City Open Data layer.
- [ ] Obtain City confirmation for Common_Services_PROD layer redistribution and derived-geometry rights, including the Woolpert-derived building layer and river provenance.
- [ ] Obtain the bicycle facility data dictionary and authoritative coded values for `status`, `facility_c`, `priority`, and `yr_constr`.
- [ ] Query feature counts and record retrieval timestamp, service version/ETag, query parameters, and response checksum for each approved layer.
- [ ] Retrieve a small, bounded sample for each candidate layer; preserve stable IDs and source attributes.
- [ ] Validate geometry type, null/duplicate IDs, invalid geometries, bounds, coordinate units, and attribute domains.
- [ ] Confirm the EPSG:2274 datum/units and test a known downtown control point against an independent reference.
- [ ] Produce per-layer attribution and provenance manifest entries.
- [ ] Have an independent reviewer inspect the evidence and record the Critic/falsification result.

Until those checks are complete, MEM-WO-01 remains **PARTIAL** and MEM-WO-02 data ingestion remains **BLOCKED** for real Memphis source data. Fixture-only parser development may proceed separately without embedding unapproved third-party data.

## 7. Research sources

- City of Memphis Open Data Hub: https://data.memphistn.gov/
- City GIS REST service directory: https://gis.memphistn.gov/server/rest/services
- City Common Services MapServer: https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer
- Bike Facilities layer metadata: https://services2.arcgis.com/saWmpKJIUAjyyNVc/arcgis/rest/services/Bike_Facilities_Existing_and_Programmed/FeatureServer/0
- Memphis Open Data Policy (Sunlight Foundation policy archive): https://opendatapolicyhub.sunlightfoundation.com/collection/memphis-tn-2018-02-01/
- Memphis MPO Greenprint Plan: https://www.memphismpo.org/plans-studies/multi-modal/bicycle-and-pedestrian-planning/memphis-regional-pedestrian-and-bicycle
- OSM copyright and license: https://www.openstreetmap.org/copyright
- USGS National Map: https://www.usgs.gov/the-national-map-data-delivery

## 8. Evidence honesty

- GIS downloads: NOT RUN.
- Feature counts: NOT RUN.
- Sample geometry validation: NOT RUN.
- CRS transformation implementation/tests: NOT RUN.
- Data import and output checksums: NOT RUN.
- Live Apple Cider/Coding-agent model-backed run: NOT RUN.
- Independent Critic review: NOT RUN.
