"use client";

import { useEffect, useState } from "react";

/** Pastor Dee asked for a visitor counter, 6 Nov 2026. Shows nothing until /api/visitors has a number. */
export default function VisitorCounter({ className = "" }: { className?: string }) {
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visitors")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => typeof d?.visitors === "number" && setVisitors(d.visitors))
      .catch(() => {});
  }, []);

  if (visitors === null) return null;
  return (
    <p className={className}>
      {visitors.toLocaleString("en-US")} {visitors === 1 ? "visitor" : "visitors"} since November 2026
    </p>
  );
}
