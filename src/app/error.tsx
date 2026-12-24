"use client";

import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">
          Something went wrong
        </h1>
        <p className="mt-2 text-surface-500 dark:text-surface-400">
          This tool hit an unexpected error. Your input stays in your browser and was not sent anywhere.
        </p>
        {error.digest && (
          <p className="mt-2 text-xs text-surface-500 dark:text-surface-400">Reference: {error.digest}</p>
        )}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            <RotateCcw className="h-4 w-4" />
            Try again
          </button>
          <Link href="/" className="btn-secondary">
            <Home className="h-4 w-4" />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
