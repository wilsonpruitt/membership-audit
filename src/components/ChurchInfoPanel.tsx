"use client";

import type { ChurchInfo } from "@/lib/churchInfo";

export function ChurchInfoPanel({
  info,
  onChange,
}: {
  info: ChurchInfo;
  onChange: (info: ChurchInfo) => void;
}) {
  function field(key: keyof ChurchInfo, label: string, placeholder: string) {
    return (
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-neutral-500">{label}</span>
        <input
          className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-2 py-1.5"
          value={info[key]}
          placeholder={placeholder}
          onChange={(e) => onChange({ ...info, [key]: e.target.value })}
        />
      </label>
    );
  }

  return (
    <details className="rounded-lg border border-neutral-300 dark:border-neutral-700 p-4">
      <summary className="cursor-pointer text-sm font-medium">
        Church info (fills in letter templates)
      </summary>
      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        {field("churchName", "Church name", "Covenant United Methodist Church")}
        {field("membershipSecretaryName", "Membership secretary name", "Jane Doe")}
        {field("membershipSecretaryEmail", "Membership secretary email", "membership@church.org")}
        {field("churchPhone", "Church phone", "(512) 555-0100")}
      </div>
    </details>
  );
}
