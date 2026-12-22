# Memphis GIS Source Register — WO-MEM-01

**Project:** Memphis Bike City  
**Repository:** `ljrseals-dev/City-of-Memphis`  
**Research date:** 2026-12-21  
**Status:** Research candidates identified; redistribution and runtime-use permissions are not yet approved.

This register records source discovery, not permission to redistribute. A public REST endpoint is not, by itself, proof of an open license.

## 1. Candidate sources

| Layer | Publisher / source | Geometry / CRS evidence | Intended use | Status |
|---|---|---|---|---|
| Existing and programmed bike facilities | City of Memphis Data Hub; ArcGIS FeatureServer | Polyline; service metadata reports WKID 102100 / EPSG:3857. Fields include facility name/type, status, route ID, mileage, and year constructed. | Primary cycling-network layer | **Hold:** confirm dataset terms, attribution, and field meanings before importing or redistributing. |
| Memphis streets and building footprints | City of Memphis GIS, Basemaps / Common_Services_PROD | Streets, major roads, Mississippi River, building footprints, parks, city boundary. The related PublicWorks Street service reports WKID 2274 / US survey feet. | Street/building/river base layers | **Hold:** identify exact sublayer/service, CRS per layer, terms, attribution, and query limits. Do not assume every layer uses the same CRS. |
| City parks | City of Memphis Parks FeatureServer; Parks_2025 layer | Point geometry, WGS84 longitude/latitude. Layer metadata identifies Trust for Public Land / ParkServe as copyright source; source description says ParkServe data was compiled by TPL. | Park destinations and green-space markers | **Hold:** TPL/ ParkServe terms and required attribution must be confirmed. Point geometry is not park-boundary geometry. |
| Regional bicycle and pedestrian plan | Memphis MPO, Memphis Regional Pedestrian and Bicycle Greenprint Plan | Adopted by the MPO Transportation Policy Board on 2025-02-27; regional planning document, not a GIS layer. | Route-planning context and future network priorities | **Reference only:** cite the plan; obtain permission/terms for any map or document assets reused. |

## 2. Source endpoints and references

- City of Memphis Open Data Hub: https://data.memphistn.gov/
- City of Memphis GIS REST services directory: https://gis.memphistn.gov/server/rest/services
- City basemap service (Common_Services_PROD): https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer
- City PublicWorks Street FeatureServer: https://maps.memphistn.gov/mapping/rest/services/PublicWorks/Street/FeatureServer
- Bike Facilities Existing and Programmed FeatureServer: https://services2.arcgis.com/saWmpKJIUAjyyNVc/arcgis/rest/services/Bike_Facilities_Existing_and_Programmed/FeatureServer
- Bike facilities layer 0 metadata: https://services2.arcgis.com/saWmpKJIUAjyyNVc/arcgis/rest/services/Bike_Facilities_Existing_and_Programmed/FeatureServer/0
- Memphis Parks FeatureServer: https://services2.arcgis.com/saWmpKJIUAjyyNVc/arcgis/rest/services/City_of_Memphis_Parks/FeatureServer
- Parks_2025 layer 3 metadata: https://services2.arcgis.com/saWmpKJIUAjyyNVc/arcgis/rest/services/City_of_Memphis_Parks/FeatureServer/3
- Memphis Regional Pedestrian and Bicycle Greenprint Plan: https://www.memphismpo.org/plans-studies/multi-modal/bicycle-and-pedestrian-planning/memphis-regional-pedestrian-and-bicycle

## 3. Technical observations

### Bike facilities

The discovered layer is a polyline FeatureServer layer with a reported Web Mercator spatial reference (WKID 102100 / 3857), maximum record count 2,000, and fields including `facility_n`, `facility_c`, `status`, `route_id`, `miles`, `priority`, and `yr_constr`.

The layer metadata reports a data edit date of 2025-05-08. A secondary catalog lists a 2025-12-04 dataset update. These dates conflict or may describe different catalog/service events; the source owner must be checked before claiming freshness. The publisher does not list a reliable update cadence.

Do not infer that a feature is currently built from a field name alone. Validate coded values and the authoritative data dictionary. Existing, programmed, funded, proposed, and under-construction facilities must remain distinguishable.

### Streets and city geometry

The City's GIS services expose streets, major roads, Mississippi River, city limits, and building-footprint layers. A related PublicWorks service reports WKID 2274 (US survey feet). Confirm the spatial reference for each selected layer and transform coordinates explicitly before using a shared local scene coordinate system.

### Parks

The Parks_2025 layer is point geometry in WGS84, not park polygons. Its metadata attributes copyright to Trust for Public Land / ParkServe. Do not render it as a park boundary or claim City ownership of the underlying source data.

## 4. Integration gates

Before any source is included in a distributable build:

1. Obtain the exact dataset-level terms or written permission.
2. Confirm whether commercial use, modification, caching, redistribution, and derived geometry are allowed.
3. Record the required attribution text and display location.
4. Confirm update cadence, last authoritative edit, and data dictionary.
5. Verify every layer's geometry type, CRS, units, extent, and query limits.
6. Download a bounded sample and validate geometry, feature IDs, nulls, duplicates, and attribute domains.
7. Preserve retrieval timestamp, source URL, source version/ETag if available, transformation steps, and output hash.
8. Keep any source with unresolved terms disabled in release builds.

## 5. Work-order disposition

**WO-MEM-01: PARTIAL — discovery evidence recorded.**

- Official City data portals and candidate endpoints identified.
- Bike facility schema and CRS discovered.
- Parks source provenance identified.
- Regional bicycle plan adoption date verified.
- Dataset licensing, bike-facility field semantics, and exact street/building sublayer selection remain unresolved.

**WO-MEM-02 is blocked** until the source-owner terms and attribution requirements are confirmed and a bounded data sample has been validated. No GIS dataset has been downloaded, imported, or approved by this research record.

## 6. Accuracy and safety

The current 3D environment remains illustrative. No route in the application is approved for real-world navigation or cycling safety decisions. Planned infrastructure must never be displayed as existing infrastructure without an explicit status distinction.
