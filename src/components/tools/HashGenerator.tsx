"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { CopyButton } from "@/components/CopyButton";
import { md5, shaDigest, hmacSha256 } from "@/lib/hash";
import { fileTooLargeMessage } from "@/lib/limits";

interface HashResult {
  algorithm: string;
  hash: string;
  length: number;
}

export default function HashGenerator() {
  const [input, setInput] = useState("");
  const [upperCase, setUpperCase] = useState(false);
  const [hashes, setHashes] = useState<HashResult[]>([]);
  const [hmacMode, setHmacMode] = useState(false);
  const [hmacKey, setHmacKey] = useState("");
  const [hmacHash, setHmacHash] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const generateHashes = useCallback(async (text: string) => {
    if (!text) {
      setHashes([]);
      setHmacHash("");
      return;
    }

    try {
      const [sha1, sha256, sha512] = await Promise.all([
        shaDigest("SHA-1", text),
        shaDigest("SHA-256", text),
        shaDigest("SHA-512", text),
      ]);

      setHashes([
        { algorithm: "MD5", hash: md5(text), length: 32 },
        { algorithm: "SHA-1", hash: sha1, length: 40 },
        { algorithm: "SHA-256", hash: sha256, length: 64 },
        { algorithm: "SHA-512", hash: sha512, length: 128 },
      ]);
    } catch {
      // Fallback for environments without crypto.subtle
      setHashes([
        { algorithm: "MD5", hash: md5(text), length: 32 },
      ]);
    }
  }, []);

  const generateHmac = useCallback(async (text: string, key: string) => {
    if (!text || !key) {
      setHmacHash("");
      return;
    }
    try {
      const result = await hmacSha256(key, text);
      setHmacHash(result);
    } catch {
      setHmacHash("");
    }
  }, []);

  useEffect(() => {
    generateHashes(input);
  }, [input, generateHashes]);

  useEffect(() => {
    if (hmacMode) {
      generateHmac(input, hmacKey);
    }
  }, [input, hmacKey, hmacMode, generateHmac]);

  const formatHash = (hash: string) => (upperCase ? hash.toUpperCase() : hash.toLowerCase());

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const tooLarge = fileTooLargeMessage(file);
    setUploadError(tooLarge ?? "");
    if (tooLarge) {
      e.target.value = "";
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setInput(text);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={upperCase}
            onChange={(e) => setUpperCase(e.target.checked)}
            className="rounded border-surface-300 dark:border-surface-600"
          />
          <span className="text-sm text-surface-700 dark:text-surface-300">Uppercase output</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={hmacMode}
            onChange={(e) => setHmacMode(e.target.checked)}
            className="rounded border-surface-300 dark:border-surface-600"
          />
          <span className="text-sm text-surface-700 dark:text-surface-300">HMAC mode</span>
        </label>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="btn-secondary text-sm"
        >
          Hash a File
        </button>
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileSelect}
        />
        {fileName && (
          <span className="text-xs text-surface-500 dark:text-surface-400">
            File: {fileName}
          </span>
        )}
        {uploadError && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {uploadError}
          </p>
        )}
      </div>

      {hmacMode && (
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
            HMAC Key (SHA-256)
          </label>
          <input
            type="text"
            className="input-field w-full font-mono"
            value={hmacKey}
            onChange={(e) => setHmacKey(e.target.value)}
            placeholder="Enter HMAC key..."
          />
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">
            Input Text
          </label>
          <span className="text-xs text-surface-500 dark:text-surface-400">
            UTF-8 encoded &middot; {input.length} chars
          </span>
        </div>
        <textarea
          className="input-field w-full h-32 text-sm font-mono resize-y"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to hash..."
          spellCheck={false}
        />
      </div>

      {hmacMode && hmacHash && (
        <div className="rounded-lg border border-purple-300 dark:border-purple-700 bg-purple-50 dark:bg-purple-900/30 p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-purple-800 dark:text-purple-200">
              HMAC-SHA256
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-purple-600 dark:text-purple-400">
                {hmacHash.length * 4} bits
              </span>
              <CopyButton text={formatHash(hmacHash)} />
            </div>
          </div>
          <p className="text-sm font-mono break-all text-purple-900 dark:text-purple-100">
            {formatHash(hmacHash)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hashes.map((h) => (
          <div
            key={h.algorithm}
            className="rounded-lg border border-surface-300 dark:border-surface-600 bg-white dark:bg-surface-900 p-4"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-surface-700 dark:text-surface-300">
                {h.algorithm}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-surface-500 dark:text-surface-400">
                  {h.length * 4} bits
                </span>
                <CopyButton text={formatHash(h.hash)} />
              </div>
            </div>
            <p className="text-sm font-mono break-all text-surface-900 dark:text-surface-100">
              {formatHash(h.hash)}
            </p>
          </div>
        ))}
      </div>

      {hashes.length === 0 && (
        <div className="rounded-lg border border-surface-300 dark:border-surface-600 bg-white dark:bg-surface-900 p-8 text-center">
          <p className="text-surface-400 dark:text-surface-500 text-sm">
            Enter text above to generate hashes
          </p>
        </div>
      )}
    </div>
  );
}
