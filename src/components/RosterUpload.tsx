"use client";

import { useRef, useState } from "react";
import { parseRosterCsv } from "@/lib/csv";
import type { Member } from "@/lib/types";

export function RosterUpload({
  onLoaded,
}: {
  onLoaded: (members: Member[]) => void;
}) {
  const [warnings, setWarnings] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setFileName(file.name);
    const { members, warnings } = await parseRosterCsv(file);
    setWarnings(warnings);
    onLoaded(members);
  }

  return (
    <div className="rounded-lg border border-border-hair bg-ivory p-5 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="btn-primary px-4 py-2 text-sm"
        >
          Upload roster CSV
        </button>
        <a
          href="/roster-template.csv"
          download
          className="text-sm"
        >
          Download a blank template
        </a>
        {fileName && (
          <span className="text-sm" style={{ color: "var(--fg-quiet)" }}>
            {fileName}
          </span>
        )}
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>
      <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
        The only column that has to be there is a name. Columns are matched by
        heading, so most exports work without editing; anything unrecognized is
        listed below rather than silently dropped. Nothing is uploaded — the file is
        read in your browser.
      </p>
      {warnings.length > 0 && (
        <div
          className="rounded-md p-4 text-sm max-h-56 overflow-y-auto"
          style={{ background: "var(--warn-bg)", color: "#6b4a1a" }}
        >
          <p className="font-semibold mb-1.5">
            {warnings.length} note{warnings.length === 1 ? "" : "s"} on this import
          </p>
          <ul className="list-disc list-outside pl-5 space-y-1">
            {warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
