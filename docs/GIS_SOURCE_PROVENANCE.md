# GIS Source Provenance Investigation

Research snapshot: 2026-12-22. Candidate endpoints were identified in the prior GIS qualification pass. None is approved.

| Category | Candidate | Provider / lineage | Disposition |
|---|---|---|---|
| Streets | https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/17 | City GIS candidate; upstream chain unknown | PROVENANCE_PENDING |
| Rivers | https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/24 | Description names David Walker / EnSafe and historic USGS quadrangles; rights unknown | PROVENANCE_PENDING |
| Buildings | https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/28 | Description references Woolpert / USGS contract task; rights unknown | PROVENANCE_PENDING |
| Parks | https://maps.memphistn.gov/mapping/rest/services/Basemaps/Common_Services_PROD/MapServer/32 | Multiple jurisdictions; source and feature-level rights unknown | PROVENANCE_PENDING |
| Bicycle infrastructure | https://services2.arcgis.com/saWmpKJIUAjyyNVc/arcgis/rest/services/Bike_Facilities_Existing_and_Programmed/FeatureServer/0 | City Data Hub candidate; field dictionary and upstream chain incomplete | PROVENANCE_PENDING |

## City of Memphis
The official https://data.memphistn.gov/ portal is managed by the City Office of Performance Management. The City Open Data Policy describes data placed on its portal as available without registration/license requirement and says the City licenses Open Data it publishes for free reuse, requesting citation and disclosure of material changes. This is not a blanket license for every ArcGIS REST service. Confirm exact portal item, publisher, license metadata, upstream sources, and restrictions per dataset.

## Shelby County ReGIS
The official ReGIS description at https://www.shelbycountytn.gov/467/REGIS-Regional-GIS describes collaborative regional GIS, public access, and protection of sensitive/proprietary information. The exact agreement applicable to a candidate layer was not retrieved. Contract terms, owner, public display, local cache, modification, derivatives, and transfer/redistribution clauses are INSUFFICIENT_EVIDENCE. Do not assert a clause applies without the executed agreement and its scope.

## Federal and community sources
- USGS: The National Map FAQ says its downloaded map services/data are public domain and requests acknowledgment. Product-specific; third-party and contractor components require separate review.
- Census/TIGER: retain exact product/release documentation and terms.
- FEMA and EPA: retain dataset-specific metadata, notices, and third-party provenance.
- OpenStreetMap: ODbL 1.0 requires attribution; share-alike can apply to redistributed data and derivative databases. Analyze derivative versus collective database for the actual architecture.

## Required evidence actions
1. Capture exact City portal item pages and dataset license metadata.
2. Obtain City confirmation for Common_Services_PROD redistribution and derivative geometry, including river/building upstream components.
3. Obtain the ReGIS agreement applicable to any selected source and document display, cache, derivative, and redistribution clauses.
4. Obtain bicycle facility field dictionaries and authoritative status codes.
5. Archive evidence bytes, compute SHA-256, record retrieval time/source URL, and obtain independent review.
6. Record feature counts, extraction parameters, service version/ETag, CRS, and sample validation only after authorized retrieval.

Feature downloads, ReGIS agreement retrieval, full upstream verification, and legal approval are NOT RUN.
