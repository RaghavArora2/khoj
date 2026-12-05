export type VectorHit = {
  id: string;
  score: number;
};

export interface VectorStore {
  query(vector: number[], k: number): Promise<VectorHit[]>;
  invalidate(): void;
}
