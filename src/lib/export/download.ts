export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Yields to the browser's paint cycle. Used so a loading spinner actually
 * paints before a synchronous, potentially CPU-heavy generation step (e.g.
 * PDF layout) blocks the main thread.
 */
export function yieldToPaint(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}
