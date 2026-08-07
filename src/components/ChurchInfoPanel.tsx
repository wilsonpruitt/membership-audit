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
        <span style={{ color: "var(--fg-muted)" }}>{label}</span>
        <input
          className="rounded-md border border-border-strong bg-parchment px-2.5 py-1.5"
          value={info[key]}
          placeholder={placeholder}
          onChange={(e) => onChange({ ...info, [key]: e.target.value })}
        />
      </label>
    );
  }

  return (
    <details className="rounded-lg border border-border-hair bg-ivory p-5">
      <summary className="cursor-pointer text-sm font-medium" style={{ color: "var(--fen)" }}>
        Church details, used to fill in the correspondence
      </summary>
      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        {field("churchName", "Church name", "Covenant United Methodist Church")}
        {field("membershipSecretaryName", "Membership secretary", "Jane Doe")}
        {field("membershipSecretaryEmail", "Membership secretary email", "membership@church.org")}
        {field("churchPhone", "Church phone", "(512) 555-0100")}
      </div>
      <p className="text-xs mt-3" style={{ color: "var(--fg-quiet)" }}>
        Letters are addressed from the membership secretary rather than the pastor,
        following ¶228.2.b, which assigns this work to the membership secretary, the
        church council, and the evangelism ministry chairperson alongside the pastor.
      </p>
    </details>
  );
}
