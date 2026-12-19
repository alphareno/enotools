export interface JwtParts {
  header: Record<string, unknown> | null;
  payload: Record<string, unknown> | null;
  signature: string;
  headerRaw: string;
  payloadRaw: string;
  signatureRaw: string;
  isValid: boolean;
  error: string | null;
}

export function parseJwt(token: string): JwtParts {
  const trimmed = token.trim();
  if (!trimmed) {
    return {
      header: null,
      payload: null,
      signature: "",
      headerRaw: "",
      payloadRaw: "",
      signatureRaw: "",
      isValid: false,
      error: null,
    };
  }

  const parts = trimmed.split(".");
  if (parts.length !== 3) {
    return {
      header: null,
      payload: null,
      signature: "",
      headerRaw: "",
      payloadRaw: "",
      signatureRaw: "",
      isValid: false,
      error: "Invalid JWT structure. A JWT must have 3 parts separated by dots.",
    };
  }

  try {
    const headerJson = JSON.parse(atob(parts[0].replace(/-/g, "+").replace(/_/g, "/")));
    const payloadJson = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));

    return {
      header: headerJson,
      payload: payloadJson,
      signature: parts[2],
      headerRaw: parts[0],
      payloadRaw: parts[1],
      signatureRaw: parts[2],
      isValid: true,
      error: null,
    };
  } catch {
    return {
      header: null,
      payload: null,
      signature: "",
      headerRaw: parts[0],
      payloadRaw: parts[1],
      signatureRaw: parts[2],
      isValid: false,
      error: "Failed to decode JWT. The token may be malformed or contain invalid Base64.",
    };
  }
}

export function syntaxHighlight(json: string): string {
  const escaped = json
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = "text-amber-600 dark:text-amber-400"; // number
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = "text-blue-600 dark:text-blue-400"; // key
        } else {
          cls = "text-emerald-600 dark:text-emerald-400"; // string
        }
      } else if (/true|false/.test(match)) {
        cls = "text-purple-600 dark:text-purple-400"; // boolean
      } else if (/null/.test(match)) {
        cls = "text-surface-400"; // null
      }
      return `<span class="${cls}">${match}</span>`;
    }
  );
}
