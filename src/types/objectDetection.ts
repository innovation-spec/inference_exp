export type BoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type ObjectDetection = {
  label: string;
  confidence: number;
  box: BoundingBox;
};
