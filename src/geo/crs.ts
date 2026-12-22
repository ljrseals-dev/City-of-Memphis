import proj4 from "proj4";

/** Coordinates are always [x, y] in the declared CRS: longitude/latitude for EPSG:4326. */
export type CrsCode = "EPSG:4326" | "EPSG:3857" | "EPSG:2274";
export interface CrsMetadata {
  code: CrsCode;
  name: string;
  axisOrder: "longitude-latitude" | "easting-northing";
  units: "degrees" | "metres" | "US survey feet";
  datum: string;
}
export const CRS: Record<CrsCode, CrsMetadata> = {
  "EPSG:4326": { code: "EPSG:4326", name: "WGS 84", axisOrder: "longitude-latitude", units: "degrees", datum: "WGS 84" },
  "EPSG:3857": { code: "EPSG:3857", name: "WGS 84 / Pseudo-Mercator", axisOrder: "easting-northing", units: "metres", datum: "WGS 84 (spherical Mercator)" },
  "EPSG:2274": { code: "EPSG:2274", name: "NAD83 / Tennessee (US survey feet)", axisOrder: "easting-northing", units: "US survey feet", datum: "NAD83" }
};

// EPSG:2274 parameters. proj4js supplies the projection math; this definition does
// not load NADCON/NTv2 grids. Datum accuracy is therefore limited to the library's
// built-in NAD83/WGS84 operation and is not survey-grade.
proj4.defs("EPSG:2274", "+proj=lcc +lat_1=36.4166666666667 +lat_2=35.25 +lat_0=34.3333333333333 +lon_0=-86 +x_0=600000 +y_0=0 +datum=NAD83 +units=us-ft +no_defs +type=crs");

export type Coordinate = [number, number] | [number, number, number];
export interface TransformOptions { source: CrsCode; target: CrsCode; }
export class CoordinateError extends Error {
  constructor(message: string) { super(message); this.name = "CoordinateError"; }
}
function finitePair(value: readonly number[]): void {
  if (value.length < 2 || !Number.isFinite(value[0]) || !Number.isFinite(value[1])) {
    throw new CoordinateError("Coordinate must contain at least two finite numbers.");
  }
}
function validateDomain(point: readonly number[], crs: CrsCode): void {
  finitePair(point);
  if (crs === "EPSG:4326" && (point[0] < -180 || point[0] > 180 || point[1] < -90 || point[1] > 90)) {
    throw new CoordinateError("EPSG:4326 expects [longitude, latitude] within [-180,180] × [-90,90].");
  }
  if (crs === "EPSG:3857" && (Math.abs(point[0]) > 20037508.342789244 || Math.abs(point[1]) > 20037508.342789244)) {
    throw new CoordinateError("EPSG:3857 coordinate is outside the Web Mercator world bounds.");
  }
}
export function transformCoordinate(point: Coordinate, options: TransformOptions): Coordinate {
  validateDomain(point, options.source);
  const [x, y] = proj4(options.source, options.target, [point[0], point[1]]);
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw new CoordinateError("Projection produced a non-finite coordinate.");
  if (options.target === "EPSG:4326" && (x < -180 || x > 180 || y < -90 || y > 90)) {
    throw new CoordinateError("Transformed coordinate is outside the EPSG:4326 domain.");
  }
  return point.length === 3 ? [x, y, point[2]] : [x, y];
}
export function isCrsCode(value: unknown): value is CrsCode {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(CRS, value);
}
export const US_SURVEY_FEET_TO_METRES = 1200 / 3937;
