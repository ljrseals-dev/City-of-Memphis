import { Bounds, SpatialGridIndex } from "./spatial-index";

export interface Chunk<T> { key: string; bounds: Bounds; features: T[]; }
/** Builds viewport chunks from indexed features. It does not create Three.js objects. */
export function queryChunks<T extends { id: string; bounds: Bounds }>(
  index: SpatialGridIndex<T>, viewport: Bounds, chunkSize = 500
): Chunk<T>[] {
  if (!Number.isFinite(chunkSize) || chunkSize <= 0) throw new RangeError("chunkSize must be positive and finite");
  const hits = index.query(viewport), grouped = new Map<string, T[]>();
  for (const feature of hits) {
    const minX = Math.floor(feature.bounds.minX / chunkSize), maxX = Math.floor(feature.bounds.maxX / chunkSize);
    const minY = Math.floor(feature.bounds.minY / chunkSize), maxY = Math.floor(feature.bounds.maxY / chunkSize);
    if ((maxX-minX+1)*(maxY-minY+1) > 4096) continue;
    for (let x=minX; x<=maxX; x++) for (let y=minY; y<=maxY; y++) {
      const key = x + ":" + y, list = grouped.get(key) ?? [];
      if (!list.some(item => item.id === feature.id)) list.push(feature);
      grouped.set(key,list);
    }
  }
  return [...grouped.entries()].map(([key,features]) => {
    const [x,y] = key.split(":").map(Number);
    return { key, bounds: { minX:x*chunkSize,minY:y*chunkSize,maxX:(x+1)*chunkSize,maxY:(y+1)*chunkSize }, features };
  });
}
