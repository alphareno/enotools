"use client";

import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <div className="flex min-h-screen items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="mt-2 text-surface-500">EnoTools hit an unexpected error.</p>
            {error.digest && (
              <p className="mt-2 text-xs text-surface-500 dark:text-surface-400">Reference: {error.digest}</p>
            )}
            <button type="button" onClick={reset} className="btn-primary mt-8">
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
