import { CrsCode, Coordinate, transformCoordinate } from "./crs";
import { Bounds, SpatialGridIndex } from "./spatial-index";

export type GeoGeometry =
  | { type: "Point"; coordinates: Coordinate }
  | { type: "LineString"; coordinates: Coordinate[] }
  | { type: "MultiLineString"; coordinates: Coordinate[][] }
  | { type: "Polygon"; coordinates: Coordinate[][] }
  | { type: "MultiPolygon"; coordinates: Coordinate[][][] };
export interface Provenance {
  sourceId: string; sourceUrl?: string; retrievedAt: string; sourceCrs: CrsCode;
  attribution: string; license: string; redistribution: "approved" | "hold" | "unknown";
}
export interface ImportedFeature {
  id: string; sourceId: string; geometry: GeoGeometry; properties: Record<string, unknown>;
  bounds: Bounds; syntheticId: boolean; provenance: Provenance;
}
export interface ImportIssue { featureIndex: number; featureId?: string | number; message: string; }
export interface ImportResult { features: ImportedFeature[]; issues: ImportIssue[]; duplicates: string[]; index: SpatialGridIndex<ImportedFeature>; }
export interface ImportOptions {
  provenance: Provenance; targetCrs?: CrsCode; maxFeatures?: number; maxCoordinates?: number;
}
type Position = number[];
const MAX_FEATURES = 100_000, MAX_COORDINATES = 1_000_000;
function isObject(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null && !Array.isArray(value); }
function visitPositions(value: unknown, depth: number, out: Position[]): void {
  if (depth > 8) throw new Error("Geometry nesting exceeds limit");
  if (!Array.isArray(value)) throw new Error("Coordinates must be arrays");
  if (value.length >= 2 && typeof value[0] === "number" && typeof value[1] === "number") {
    if (value.some(n => typeof n !== "number") || value.length < 2 || value.length > 3) throw new Error("Position must be [x,y] or [x,y,z]");
    out.push(value as Position); return;
  }
  for (const child of value) visitPositions(child, depth + 1, out);
}
function geometryBounds(positions: Position[]): Bounds {
  return positions.reduce((b, p) => ({ minX: Math.min(b.minX,p[0]), minY: Math.min(b.minY,p[1]), maxX: Math.max(b.maxX,p[0]), maxY: Math.max(b.maxY,p[1]) }),
    { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity });
}
function mapPositions(value: unknown, source: CrsCode, target: CrsCode): unknown {
  if (!Array.isArray(value)) throw new Error("Invalid coordinate nesting");
  if (value.length >= 2 && typeof value[0] === "number" && typeof value[1] === "number") {
    return transformCoordinate(value as Coordinate, { source, target });
  }
  return value.map(child => mapPositions(child, source, target));
}
function validateGeometry(geometry: Record<string, unknown>, positions: Position[]): void {
  const type = geometry.type;
  if (!["Point","LineString","MultiLineString","Polygon","MultiPolygon"].includes(String(type))) throw new Error("Unsupported geometry type");
  if (positions.length === 0) throw new Error("Geometry contains no coordinates");
  if (type === "LineString" && positions.length < 2) throw new Error("LineString requires at least two positions");
  if (type === "Polygon" || type === "MultiPolygon") {
    const rings: unknown[] = [];
    const collect = (v: unknown): void => { if (!Array.isArray(v)) return; if (v.length && Array.isArray(v[0]) && typeof v[0][0] === "number") rings.push(v); else v.forEach(collect); };
    collect(geometry.coordinates);
    for (const ring of rings) {
      const r = ring as Position[];
      if (r.length < 4 || r[0][0] !== r[r.length-1][0] || r[0][1] !== r[r.length-1][1]) throw new Error("Polygon rings must contain at least four positions and be closed");
    }
  }
}
function transformGeometry(geometry: Record<string, unknown>, source: CrsCode, target: CrsCode): GeoGeometry {
  return { type: geometry.type as GeoGeometry["type"], coordinates: mapPositions(geometry.coordinates, source, target) } as GeoGeometry;
}
export function ingestGeoJSON(input: unknown, options: ImportOptions): ImportResult {
  const target = options.targetCrs ?? "EPSG:2274";
  const maxFeatures = Math.min(options.maxFeatures ?? MAX_FEATURES, MAX_FEATURES);
  const maxCoordinates = Math.min(options.maxCoordinates ?? MAX_COORDINATES, MAX_COORDINATES);
  if (!isObject(input) || !["Feature","FeatureCollection"].includes(String(input.type))) throw new Error("Expected GeoJSON Feature or FeatureCollection");
  // RFC 7946 GeoJSON coordinates are WGS84 longitude/latitude. Legacy non-RFC files
  // must pass their actual CRS explicitly in provenance; there is no axis guessing.
  const rawFeatures = input.type === "Feature" ? [input] : input.features;
  if (!Array.isArray(rawFeatures) || rawFeatures.length > maxFeatures) throw new Error("Feature count missing or exceeds configured limit");
  if (!options.provenance.sourceId || !options.provenance.attribution || !options.provenance.license) throw new Error("Source ID, attribution and license are required");
  const features: ImportedFeature[] = [], issues: ImportIssue[] = [], duplicates: string[] = [], seen = new Set<string>();
  const index = new SpatialGridIndex<ImportedFeature>(1000);
  let totalCoordinates = 0;
  rawFeatures.forEach((raw, featureIndex) => {
    let rawId: string | number | undefined;
    try {
      if (!isObject(raw) || raw.type !== "Feature" || !isObject(raw.geometry)) throw new Error("Malformed Feature or missing geometry");
      rawId = typeof raw.id === "string" || typeof raw.id === "number" ? raw.id : undefined;
      if (raw.properties !== null && raw.properties !== undefined && !isObject(raw.properties)) throw new Error("Feature properties must be an object or null");
      const positions: Position[] = [];
      visitPositions(raw.geometry.coordinates, 0, positions);
      totalCoordinates += positions.length;
      if (totalCoordinates > maxCoordinates) throw new Error("Coordinate count exceeds configured limit");
      validateGeometry(raw.geometry, positions);
      const geometry = transformGeometry(raw.geometry, options.provenance.sourceCrs, target);
      const projected: Position[] = [];
      visitPositions(geometry.coordinates, 0, projected);
      const syntheticId = rawId === undefined;
      const id = syntheticId ? options.provenance.sourceId + ":feature:" + featureIndex : String(rawId);
      const duplicateKey = id;
      if (seen.has(duplicateKey)) { duplicates.push(id); throw new Error("Duplicate feature identifier"); }
      seen.add(duplicateKey);
      const feature: ImportedFeature = { id, sourceId: options.provenance.sourceId, geometry, properties: { ...(raw.properties as Record<string, unknown> | null ?? {}) },
        bounds: geometryBounds(projected), syntheticId, provenance: options.provenance };
      features.push(feature); index.insert({ id, bounds: feature.bounds, value: feature });
    } catch (error) {
      issues.push({ featureIndex, ...(rawId === undefined ? {} : { featureId: rawId }), message: error instanceof Error ? error.message : String(error) });
    }
  });
  return { features, issues, duplicates, index };
}
