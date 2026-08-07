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
    <div className="rounded-lg border border-neutral-300 dark:border-neutral-700 p-4 space-y-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 px-3 py-1.5 text-sm font-medium"
        >
          Upload roster CSV
        </button>
        {fileName && (
          <span className="text-sm text-neutral-500">{fileName}</span>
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
      <p className="text-xs text-neutral-500">
        Any CSV export works — columns are matched by name (Name, Membership Type, Date of
        Baptism, Transfer In Date, Removal Date, Removal Reason, etc.). Unrecognized
        columns are listed below, not silently dropped.
      </p>
      {warnings.length > 0 && (
        <div className="rounded-md bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-800 p-3 text-sm text-amber-900 dark:text-amber-200 max-h-48 overflow-y-auto">
          <p className="font-medium mb-1">{warnings.length} note(s) on import:</p>
          <ul className="list-disc list-inside space-y-0.5">
            {warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
