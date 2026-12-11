"use client";

import { useEffect } from "react";

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  retry: () => void;
  homeHref?: string;
}

/**
 * Shared UI for route error boundaries. Without a boundary an uncaught client
 * exception leaves users on a blank white page; this keeps them on a page they
 * can recover from and surfaces the message/digest for bug reports.
 */
export function ErrorFallback({ error, retry, homeHref = "/" }: ErrorFallbackProps) {
  useEffect(() => {
    console.error("[nivro] Unhandled UI error:", error);
  }, [error]);

  return (
    <div
      role="alert"
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 16px",
      }}
    >
      <div style={{ maxWidth: 440, textAlign: "center" }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>Something went wrong</h1>
        <p style={{ fontSize: 15, opacity: 0.75, marginBottom: 20 }}>
          The page failed to load. Please try again — if it keeps happening, contact us and quote
          the code below.
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 16 }}>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              padding: "10px 18px",
              borderRadius: 8,
              background: "#1E6BE6",
              color: "#fff",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          <a
            href={homeHref}
            style={{
              padding: "10px 18px",
              borderRadius: 8,
              border: "1px solid currentColor",
              fontWeight: 600,
              opacity: 0.8,
            }}
          >
            Go home
          </a>
        </div>
        {(error.digest || error.message) && (
          <code style={{ fontSize: 12, opacity: 0.6, wordBreak: "break-word" }}>
            {error.digest ? `ref: ${error.digest}` : error.message}
          </code>
        )}
      </div>
    </div>
  );
}
