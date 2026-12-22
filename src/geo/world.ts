import { US_SURVEY_FEET_TO_METRES } from "./crs";

/** Local renderer origin in EPSG:2274 US survey feet; choose from a surveyed downtown control point. */
export interface StatePlaneOrigin { easting: number; northing: number; }
export interface WorldPosition { x: number; y: number; z: number; }
export function statePlaneToWorld(easting: number, northing: number, origin: StatePlaneOrigin, elevationMetres = 0): WorldPosition {
  if (![easting, northing, origin.easting, origin.northing, elevationMetres].every(Number.isFinite)) {
    throw new RangeError("World conversion requires finite coordinates and origin");
  }
  return {
    x: (easting - origin.easting) * US_SURVEY_FEET_TO_METRES,
    y: elevationMetres,
    z: -(northing - origin.northing) * US_SURVEY_FEET_TO_METRES
  };
}
