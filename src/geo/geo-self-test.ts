import { transformCoordinate } from "./crs";
import { ingestGeoJSON } from "./geojson";
import { SpatialGridIndex } from "./spatial-index";

/** Lightweight deterministic checks callable from a browser/dev console; not a test-runner substitute. */
export function runGeographicSelfTests(): string[] {
  const passed: string[] = [];
  const close = (a: number, b: number, tolerance: number): boolean => Math.abs(a-b) <= tolerance;
  const origin: [number, number] = [-89.97, 35.15];
  const mercator = transformCoordinate(origin, { source: "EPSG:4326", target: "EPSG:3857" });
  const back = transformCoordinate(mercator, { source: "EPSG:3857", target: "EPSG:4326" });
  if (!close(back[0], origin[0], 1e-7) || !close(back[1], origin[1], 1e-7)) throw new Error("4326/3857 round trip failed");
  passed.push("EPSG:4326 ↔ EPSG:3857 round trip");
  const statePlane = transformCoordinate(origin, { source: "EPSG:4326", target: "EPSG:2274" });
  const geographic = transformCoordinate(statePlane, { source: "EPSG:2274", target: "EPSG:4326" });
  if (!close(geographic[0], origin[0], 2e-5) || !close(geographic[1], origin[1], 2e-5)) throw new Error("4326/2274 round trip failed");
  passed.push("EPSG:4326 ↔ EPSG:2274 round trip (projection-only tolerance)");
  let rejected = false;
  try { transformCoordinate([181, 0], { source: "EPSG:4326", target: "EPSG:3857" }); } catch { rejected = true; }
  if (!rejected) throw new Error("Invalid longitude was accepted");
  passed.push("coordinate domain rejection");
  const idx = new SpatialGridIndex<string>(100);
  idx.insert({ id: "one", bounds: { minX: 0, minY: 0, maxX: 10, maxY: 10 }, value: "one" });
  if (idx.query({ minX: 5, minY: 5, maxX: 20, maxY: 20 }).length !== 1) throw new Error("Spatial query failed");
  passed.push("spatial index intersection query");
  const imported = ingestGeoJSON({ type: "FeatureCollection", features: [{ type: "Feature", id: "fixture-1", properties: { raw: 7 }, geometry: { type: "LineString", coordinates: [[-89.97,35.15],[-89.96,35.16]] } }] },
    { provenance: { sourceId: "synthetic-fixture", retrievedAt: "2026-12-22T00:00:00Z", sourceCrs: "EPSG:4326", attribution: "Synthetic test fixture", license: "CC0 synthetic", redistribution: "approved" } });
  if (imported.features.length !== 1 || imported.issues.length !== 0 || imported.features[0].properties.raw !== 7) throw new Error("GeoJSON ingestion or attribute preservation failed");
  passed.push("GeoJSON line ingestion and attribute preservation");
  return passed;
}
