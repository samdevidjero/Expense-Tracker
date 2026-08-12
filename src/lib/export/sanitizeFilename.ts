const EXTENSIONS: Record<string, string> = {
  csv: "csv",
  json: "json",
  pdf: "pdf",
};

export function sanitizeFilenameBase(input: string): string {
  const trimmed = input.trim().replace(/[\\/:*?"<>|]+/g, "-");
  return trimmed.length > 0 ? trimmed.slice(0, 80) : "expenses-export";
}

export function withExtension(base: string, format: keyof typeof EXTENSIONS): string {
  return `${sanitizeFilenameBase(base)}.${EXTENSIONS[format]}`;
}
