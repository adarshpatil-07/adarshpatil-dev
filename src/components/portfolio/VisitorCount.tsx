import { useEffect, useState } from "react";
import { recordVisit, type VisitCountResult } from "@/lib/visitor-count";
import { portfolio } from "@/data/portfolio";

export function VisitorCount() {
  const [result, setResult] = useState<VisitCountResult | null>(null);

  useEffect(() => {
    let cancelled = false;

    recordVisit()
      .then((value) => {
        if (!cancelled) setResult(value);
      })
      .catch(() => {
        if (!cancelled) {
          setResult({
            ok: false,
            count: null,
            message: "Visitor statistics are temporarily unavailable. Please check back later.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const countLabel = result?.ok
    ? result.count.toLocaleString()
    : result
      ? portfolio.copy.visitors.unavailableLabel
      : portfolio.copy.visitors.loadingLabel;

  return (
    <p aria-live="polite">
      {portfolio.copy.visitors.label}: {countLabel}
      {result && !result.ok ? ` — ${result.message}` : null}
    </p>
  );
}
