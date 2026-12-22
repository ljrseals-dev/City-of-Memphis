# Memphis Bike City

A browser-based, bicycle-first 3D city experience inspired by Memphis, Tennessee. Built with TypeScript, Three.js, and Vite.

## Current milestone

The first playable milestone includes:
- A real-time 3D scene with a Mississippi River corridor, simplified downtown street grid, riverfront promenade, bridge, and Memphis-inspired destination markers.
- A controllable bicycle with acceleration, braking, steering, distance and speed readouts.
- A smooth follow camera and responsive ride HUD.
- Browser-side WebM capture using Canvas captureStream and MediaRecorder when supported.

**Geographic accuracy notice:** the current environment is an illustrative procedural scene. Its roads, buildings, bridge, and landmark placements are not surveyed or authoritative GIS data. Do not use it for navigation or safety decisions. The next data milestone will add sourced and attributed geographic layers.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build and checks

```sh
npm run typecheck
npm run build
npm run preview
```

## Controls

- W / Up: accelerate
- S / Down: reverse
- A / Left and D / Right: steer
- Shift: brake
- Reset Ride: return to the starting point
- Record: capture a WebM video (browser support required)

## License

Original application source code in this repository is licensed under the MIT License; see [LICENSE](LICENSE).

Third-party map data, imagery, fonts, audio, models, and other assets are **not automatically relicensed** by this repository's MIT license. Each source must be reviewed and attributed under its own terms. Keep source metadata and license records with imported assets. Generated ride recordings may include third-party materials and must not be labelled MIT by default.

## Geographic engine foundation

The MEMPHIS-03 geographic foundation and its current limitations are documented in [docs/MEMPHIS-03-GEOGRAPHIC-ENGINE.md](docs/MEMPHIS-03-GEOGRAPHIC-ENGINE.md). No third-party GIS dataset is bundled; source licensing and datum-control-point validation remain gates before real-world geometry is enabled.

## Planned work

1. Verified Memphis GIS/OSM data ingestion with source, timestamp, coordinate reference system, attribution, and per-layer license metadata.
2. Correct local metric projection, district-scale terrain, streets, paths, buildings, trees, and public destinations.
3. Bicycle handling, collision boundaries, route selection, traffic and pedestrian simulation.
4. Accessible map/ride controls, location search, keyboard and touch input.
5. Video timeline, camera keyframes, title cards, quality presets, and export compatibility reporting.
6. Automated browser tests, performance budgets, deployment workflow, and a generated credits report for each export.
