"use client";

import { useEffect } from "react";
import { SITE } from "@/data/site";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Something went wrong</h1>
        <p>Try again, or call the leasing office at <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      </header>
      <div className="section" style={{ paddingTop: 18 }}>
        <button type="button" className="btn go" onClick={reset}>Try again</button>
      </div>
    </div>
  );
}
