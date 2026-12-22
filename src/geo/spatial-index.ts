export interface Bounds { minX: number; minY: number; maxX: number; maxY: number; }
export interface IndexedFeature<T> { id: string; bounds: Bounds; value: T; }

/** Uniform-grid index. Queries return unique features whose bounding boxes intersect the query. */
export class SpatialGridIndex<T> {
  private readonly cells = new Map<string, Set<string>>();
  private readonly records = new Map<string, IndexedFeature<T>>();
  constructor(readonly cellSize = 500) {
    if (!Number.isFinite(cellSize) || cellSize <= 0) throw new RangeError("cellSize must be positive and finite");
  }
  private cellRange(bounds: Bounds): [number, number, number, number] {
    return [Math.floor(bounds.minX / this.cellSize), Math.floor(bounds.minY / this.cellSize),
      Math.floor(bounds.maxX / this.cellSize), Math.floor(bounds.maxY / this.cellSize)];
  }
  private key(x: number, y: number): string { return x + ":" + y; }
  insert(record: IndexedFeature<T>): void {
    if (!record.id || ![record.bounds.minX, record.bounds.minY, record.bounds.maxX, record.bounds.maxY].every(Number.isFinite) ||
        record.bounds.minX > record.bounds.maxX || record.bounds.minY > record.bounds.maxY) {
      throw new RangeError("Invalid feature identifier or bounds");
    }
    if (this.records.has(record.id)) this.remove(record.id);
    this.records.set(record.id, record);
    const [minX, minY, maxX, maxY] = this.cellRange(record.bounds);
    if ((maxX - minX + 1) * (maxY - minY + 1) > 4096) throw new RangeError("Feature spans too many index cells");
    for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) {
      const key = this.key(x, y), cell = this.cells.get(key) ?? new Set<string>();
      cell.add(record.id); this.cells.set(key, cell);
    }
  }
  remove(id: string): boolean {
    const record = this.records.get(id); if (!record) return false;
    const [minX, minY, maxX, maxY] = this.cellRange(record.bounds);
    for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) {
      const key = this.key(x, y), cell = this.cells.get(key);
      cell?.delete(id); if (cell?.size === 0) this.cells.delete(key);
    }
    return this.records.delete(id);
  }
  query(bounds: Bounds): IndexedFeature<T>[] {
    if (![bounds.minX, bounds.minY, bounds.maxX, bounds.maxY].every(Number.isFinite) ||
        bounds.minX > bounds.maxX || bounds.minY > bounds.maxY) throw new RangeError("Invalid query bounds");
    const [minX, minY, maxX, maxY] = this.cellRange(bounds), ids = new Set<string>();
    if ((maxX - minX + 1) * (maxY - minY + 1) > 100000) throw new RangeError("Query spans too many index cells");
    for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) {
      for (const id of this.cells.get(this.key(x, y)) ?? []) ids.add(id);
    }
    return [...ids].map(id => this.records.get(id)!).filter(record =>
      record.bounds.minX <= bounds.maxX && record.bounds.maxX >= bounds.minX &&
      record.bounds.minY <= bounds.maxY && record.bounds.maxY >= bounds.minY);
  }
  get size(): number { return this.records.size; }
}
