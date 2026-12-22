# MEMPHIS-03 — Geographic Engine Foundation

**Status:** PARTIAL IMPLEMENTATION — source-data and runtime validation gates remain open.  
**Branch:** `apple-cider/memphis-03-geographic-engine`  
**Baseline:** `9bf4852733f899d76a45ee07989d82d41f1b8d5d`

## Architecture delivered

- `src/geo/crs.ts`: explicit CRS metadata, coordinate domain validation and proj4js-backed transforms.
- `src/geo/geojson.ts`: bounded GeoJSON Feature/FeatureCollection ingestion, geometry validation, transformed coordinates, source provenance, raw property preservation, duplicate-ID reporting and invalid-feature issues.
- `src/geo/spatial-index.ts`: uniform-grid spatial index with bounding-box intersection queries and limits on pathological cell coverage.
- `src/geo/world.ts`: EPSG:2274 US-survey-foot to local metric Three.js axes conversion. East maps to +X; north maps to -Z.
- `src/geo/chunks.ts`: viewport-query chunk grouping. This is a data-side chunk planner, not yet a Three.js scene streaming integration.
- `src/geo/geo-self-test.ts`: deterministic in-app checks that can be invoked manually; it is not connected to an automated test runner and has NOT RUN.

## Supported coordinate systems

| CRS | Axis order | Units | Implementation |
|---|---|---|---|
| EPSG:4326 | longitude, latitude | degrees | proj4js |
| EPSG:3857 | easting, northing | metres | proj4js |
| EPSG:2274 | easting, northing | US survey feet | explicit EPSG Lambert Conformal Conic definition + proj4js |

EPSG:2274 definition uses NAD83 / GRS80, central meridian -86°, latitude of false origin 34.3333333333333°, standard parallels 36.4166666666667° and 35.25°, false easting 600,000 US survey feet, false northing 0, and US survey foot units. The definition was checked against the published EPSG:2274 parameter record: https://epsg.io/2274.

**Transformation limitation:** proj4js provides projection mathematics, but this application does not bundle NADCON/NTv2 grid files or select a high-accuracy NAD83 realization operation. EPSG:2274 transformations here are projection-level engineering transforms, not survey-grade datum transformations. EPSG:2274 itself is unsuitable for claims better than approximately three feet where higher-accuracy NAD83(HARN)/SPCS realizations are required. A local control-point comparison is still required before using real Memphis geometry.

Coordinates are always represented as `[x,y]` or `[x,y,z]`. For EPSG:4326 this means `[longitude,latitude]`; no latitude/longitude swapping is attempted. Missing CRS must be resolved by source metadata before calling ingestion. RFC 7946 GeoJSON uses WGS84 longitude/latitude, but this implementation uses the explicit `provenance.sourceCrs` value and never guesses based on coordinate magnitudes.

## GeoJSON and provenance

Supported geometry: Point, LineString, MultiLineString, Polygon and MultiPolygon. Feature and FeatureCollection inputs are accepted. Feature properties are shallow-copied without renaming. IDs are retained as strings; features without IDs receive deterministic source-and-index IDs and are marked `syntheticId`. Duplicate IDs and invalid features are reported; malformed features are not silently treated as valid.

Default hard limits: 100,000 features and 1,000,000 coordinate positions per import. Polygon rings must have at least four positions and be closed. Spatial-index insertion/query cell limits protect against enormous bounding boxes. These limits are defensive defaults, not a complete hostile-input sandbox.

Every import requires source ID, retrieval timestamp, source CRS, attribution, license label and redistribution disposition. A license label of `hold` or `unknown` does not grant redistribution permission. Keep such data out of distributable assets.

## Memphis source governance

No real Memphis dataset is imported by this change. MEMPHIS-02 source qualification recorded the following holds:

- City streets, city boundary, river polygon, buildings and parks: redistribution/derivative rights and dataset-specific attribution not established.
- Existing/programmed bicycle facilities: conditional hold pending exact item-level terms and authoritative field-domain dictionary.
- OSM: ODbL obligations not reviewed for this product's distribution model.
- USGS 3DEP: no product selected and no product-specific metadata/terms reviewed.

Synthetic fixture data exists only inside the self-test function and is explicitly attributed as a synthetic fixture. It is not packaged as a city dataset.

## Rendering and bicycle integration

The existing Three.js illustrative scene, bicycle controller, input mappings, camera tracking and WebM MediaRecorder path were not replaced. No approved geographic dataset was available to ground the river, streets, buildings or parks, so the existing illustrative world remains visibly non-authoritative and the app must not be used for navigation or safety decisions.

The new chunk planner and world-coordinate converter are not yet wired into Three.js meshes, viewport streaming, disposal or collision surfaces. No rendering performance measurements were taken. Bicycle interaction against GIS streets, terrain, collision geometry and ground contact has not been verified.

## Validation record

- `npm run typecheck`: NOT RUN — no Apple Cider/Coding-agent execution environment was available in this session.
- `npm run build`: NOT RUN — same reason.
- Unit tests / automated geographic tests: NOT RUN — package.json has no test script and the manual self-test has not been executed.
- Browser gameplay, recording, collision and camera regression: NOT RUN — no browser runtime was available.
- GIS service downloads, feature counts, license checks, control-point comparisons and real-data ingestion: NOT RUN — rights and source qualification remain unresolved.
- Independent Critic review: NOT RUN — no agent orchestration runner was exposed to this session.

## Next qualification gates

1. Obtain written/dataset-specific redistribution and derivative-use permission for City GIS layers.
2. Confirm the authoritative EPSG:2274 datum realization and compare Memphis control points with a trusted independent reference.
3. Add fixture-driven automated tests to a configured test runner and run them in CI.
4. Integrate only approved layers into Three.js, with chunk disposal and explicit render budgets.
5. Add route-surface/collision integration without changing bicycle input or recording behavior.
6. Run browser regression tests and independent read-only review before considering this milestone complete.
