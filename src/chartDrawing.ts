// Persisted drawing finishes, shared by statistical chart renderers and validators.
export const chartDrawingStyles = Object.freeze(['standard', 'wireframe', 'sketch'] as const);
export type ChartDrawingStyle = (typeof chartDrawingStyles)[number];

// Estimated coverage of the series paint on its background for inside labels.
export function chartInkCoverage(style: ChartDrawingStyle = 'standard'): number {
  if (style === 'wireframe') return 0.12;
  if (style === 'sketch') return 0.32;
  return 1;
}
