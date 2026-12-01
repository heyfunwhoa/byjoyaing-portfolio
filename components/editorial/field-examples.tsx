"use client";

import { useState } from "react";
import { fieldExamples } from "@/lib/work/field-examples";

/** Two employer field examples with their sources. Moved from Account Intelligence into Work. */
export function FieldExamples() {
  const [id, setId] = useState<string>(fieldExamples[0].id);
  const record =
    fieldExamples.find((item) => item.id === id) ?? fieldExamples[0];
  return (
    <div>
      <div
        role="group"
        aria-label="Choose an example"
        className="flex flex-wrap gap-2"
      >
        {fieldExamples.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={record.id === item.id}
            className="min-h-11 rounded-lg border border-border px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent/10"
            onClick={() => setId(item.id)}
          >
            {item.company}
          </button>
        ))}
      </div>
      <article
        className="mt-4 rounded-xl border border-border bg-background p-5 sm:p-6"
        aria-labelledby="record-title"
      >
        <p className="text-sm text-muted">{record.kind}</p>
        <h5 id="record-title" className="mt-1 font-display text-xl">
          {record.title}
        </h5>
        <dl className="mt-4 grid gap-4 text-base leading-7">
          <div>
            <dt className="font-semibold">Context</dt>
            <dd>{record.context}</dd>
          </div>
          <div>
            <dt className="font-semibold">What I did</dt>
            <dd>{record.action}</dd>
          </div>
          <div>
            <dt className="font-semibold">What came of it</dt>
            <dd>{record.outcome}</dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap gap-x-6 text-sm">
          <a
            href={record.artifact.href}
            className="inline-flex min-h-11 items-center text-accent underline"
          >
            {record.artifact.label}
          </a>
          <a
            href={record.source.href}
            className="inline-flex min-h-11 items-center text-accent underline"
          >
            {record.source.label}
          </a>
        </div>
      </article>
    </div>
  );
}
