"use client";

import { ErrorFallback } from "@/components/shared/ErrorFallback/ErrorFallback";

export default function AdminError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return <ErrorFallback error={error} retry={unstable_retry} homeHref="/admin" />;
}
