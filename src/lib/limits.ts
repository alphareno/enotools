export const MAX_FILE_BYTES = 10 * 1024 * 1024;

const MB = 1024 * 1024;

export function fileTooLargeMessage(
  file: { size: number },
  maxBytes: number = MAX_FILE_BYTES
): string | null {
  if (file.size <= maxBytes) return null;
  return `File is too large (${(file.size / MB).toFixed(1)} MB). Maximum is ${maxBytes / MB} MB.`;
}
