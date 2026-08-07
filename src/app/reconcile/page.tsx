"use client";

import Link from "next/link";
import { useMemo } from "react";
import Papa from "papaparse";
import { RosterUpload } from "@/components/RosterUpload";
import { downloadCsv } from "@/lib/csv";
import { reconcile } from "@/lib/reconciliation";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import type { Member } from "@/lib/types";

// Module-level so it's referentially stable — useLocalStorageState's `initial` param
// must not be a fresh array literal on every render.
const NO_MEMBERS: Member[] = [];

export default function ReconcilePage() {
  const [members, setMembers] = useLocalStorageState<Member[]>(
    "membership-audit:reconcile:members",
    NO_MEMBERS
  );
  const [startOfYearCount, setStartOfYearCount] = useLocalStorageState<number>(
    "membership-audit:reconcile:startCount",
    0
  );
  const [auditYear, setAuditYear] = useLocalStorageState<number>(
    "membership-audit:reconcile:auditYear",
    new Date().getFullYear()
  );

  const result = useMemo(
    () => reconcile({ members, auditYear, startOfYearCount }),
    [members, auditYear, startOfYearCount]
  );

  function exportSummary() {
    const rows = [
      { Line: "Start of year", Count: result.startOfYearCount },
      { Line: "Received — transfers in", Count: result.received.transfersIn },
      {
        Line: "Received — professed or confirmed",
        Count: result.received.professedOrBaptized,
      },
      { Line: "Received — restored", Count: result.received.restored },
      { Line: "Received — total", Count: result.received.total },
      { Line: "Removed — transfers out", Count: result.removed.transfersOut },
      {
        Line: "Removed — by charge conference action",
        Count: result.removed.removedByAction,
      },
      { Line: "Removed — withdrawn", Count: result.removed.withdrawn },
      { Line: "Removed — deceased", Count: result.removed.deceased },
      { Line: "Removed — total", Count: result.removed.total },
      {
        Line: "Expected end of year (start + received − removed)",
        Count: result.expectedEndOfYearCount,
      },
      { Line: "Actual end of year (from roster)", Count: result.actualEndOfYearCount },
      {
        Line: "Balances",
        Count: result.balances ? "Yes" : `No — off by ${result.gap}`,
      },
    ];
    downloadCsv("reconciliation-summary.csv", Papa.unparse(rows));
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-14 space-y-6">
      <header className="space-y-3">
        <p className="eyebrow">Worksheet</p>
        <h1 className="display text-4xl">Reconciliation</h1>
        <p className="prose-body" style={{ color: "var(--fg-muted)" }}>
          ¶231 asks the church council to appoint a committee to audit the membership
          record and report annually to the charge conference. This is that
          committee&rsquo;s arithmetic: the count you began the year with, plus
          everyone received, minus everyone removed, against the count you ended
          with. Nothing here is filed with the annual conference for you.{" "}
          <Link href="/guide#report">More on the annual report.</Link>
        </p>
      </header>

      <RosterUpload onLoaded={setMembers} />

      <div className="flex flex-wrap gap-5">
        <label className="flex flex-col gap-1 text-sm">
          <span style={{ color: "var(--fg-muted)" }}>Audit year</span>
          <input
            type="number"
            className="rounded-md border border-border-strong bg-parchment px-2.5 py-1.5 w-32"
            value={auditYear}
            onChange={(e) => setAuditYear(Number(e.target.value))}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span style={{ color: "var(--fg-muted)" }}>
            Professing members at the start of the year
          </span>
          <input
            type="number"
            className="rounded-md border border-border-strong bg-parchment px-2.5 py-1.5 w-44"
            value={startOfYearCount}
            onChange={(e) => setStartOfYearCount(Number(e.target.value))}
          />
        </label>
      </div>

      {members.length > 0 && (
        <>
          <div className="rounded-lg border border-border-hair bg-ivory overflow-hidden">
            <Row label="Start of year" value={result.startOfYearCount} />
            <Row label="Transfers in" value={result.received.transfersIn} prefix="+" />
            <Row
              label="Professed or confirmed"
              value={result.received.professedOrBaptized}
              prefix="+"
            />
            <Row label="Restored" value={result.received.restored} prefix="+" />
            <Row label="Received, total" value={result.received.total} bold />
            <Row label="Transfers out" value={result.removed.transfersOut} prefix="−" />
            <Row
              label="Removed by charge conference action"
              value={result.removed.removedByAction}
              prefix="−"
            />
            <Row label="Withdrawn" value={result.removed.withdrawn} prefix="−" />
            <Row label="Deceased" value={result.removed.deceased} prefix="−" />
            <Row label="Removed, total" value={result.removed.total} bold />
            <Row
              label="Expected end of year"
              value={result.expectedEndOfYearCount}
              bold
            />
            <Row
              label="Actual end of year, from the roster"
              value={result.actualEndOfYearCount}
              bold
            />
            <div
              className="px-4 py-3 text-sm font-medium border-t border-border-strong"
              style={{
                color: result.balances ? "var(--ok)" : "var(--danger)",
                background: result.balances ? "var(--ok-bg)" : "var(--danger-bg)",
              }}
            >
              {result.balances
                ? "The year balances."
                : `Off by ${result.gap}. The records below are the likely reason.`}
            </div>
          </div>

          {result.incompleteRecords.length > 0 && (
            <div
              className="rounded-lg p-4 text-sm"
              style={{ background: "var(--warn-bg)", color: "#6b4a1a" }}
            >
              <p className="font-semibold mb-1.5">
                {result.incompleteRecords.length} record
                {result.incompleteRecords.length === 1 ? "" : "s"} missing something
                ¶230.1 requires
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1">
                {result.incompleteRecords.map(({ member, issue }, i) => (
                  <li key={i}>
                    {member.name} — {issue}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            className="btn-secondary text-sm px-4 py-2"
            onClick={exportSummary}
          >
            Export this summary
          </button>
        </>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  bold,
  prefix,
}: {
  label: string;
  value: number | string;
  bold?: boolean;
  prefix?: string;
}) {
  return (
    <div
      className={`flex justify-between gap-4 px-4 py-2.5 text-sm border-t border-border-hair first:border-t-0 ${
        bold ? "font-semibold" : ""
      }`}
      style={{ color: bold ? "var(--fen)" : "var(--fg-muted)" }}
    >
      <span>
        {prefix && (
          <span className="inline-block w-4" style={{ color: "var(--fg-quiet)" }}>
            {prefix}
          </span>
        )}
        {label}
      </span>
      <span>{value}</span>
    </div>
  );
}
