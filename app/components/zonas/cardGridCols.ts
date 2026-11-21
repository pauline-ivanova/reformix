/**
 * Tailwind grid column classes that avoid a single orphan card on the last row.
 * 3-up when count ÷ 3, or odd ≥3 (last row of 2). Even counts stay 2-up.
 */
export function cardGridColsClass(count: number): string {
  if (count <= 1) return 'grid-cols-1';
  if (count % 3 === 0 || (count % 2 === 1 && count >= 3)) {
    return 'grid-cols-1 md:grid-cols-3';
  }
  return 'grid-cols-1 md:grid-cols-2';
}
