export function encodeBase64(str: string, safe: boolean): string {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  let result = btoa(binary);
  if (safe) {
    result = result.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  return result;
}

export function decodeBase64(str: string, safe: boolean): string {
  let b64 = str;
  if (safe) {
    b64 = b64.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4;
    if (pad) b64 += "=".repeat(4 - pad);
  }
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const decoder = new TextDecoder();
  return decoder.decode(bytes);
}
