"use client";

import { ErrorFallback } from "@/components/shared/ErrorFallback/ErrorFallback";

// Catches errors thrown in the root layout or in layouts' providers
// (Auth/Theme/Cart), which segment-level error.tsx files cannot catch.
export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0 }}>
        <title>Something went wrong | Nivro</title>
        <ErrorFallback error={error} retry={unstable_retry} homeHref="/en" />
      </body>
    </html>
  );
}
