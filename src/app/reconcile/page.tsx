"use client";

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
      { Line: "Received — professed/confirmed", Count: result.received.professedOrBaptized },
      { Line: "Received — restored", Count: result.received.restored },
      { Line: "Received — total", Count: result.received.total },
      { Line: "Removed — transfers out", Count: result.removed.transfersOut },
      { Line: "Removed — by charge conference action", Count: result.removed.removedByAction },
      { Line: "Removed — withdrawn", Count: result.removed.withdrawn },
      { Line: "Removed — deceased", Count: result.removed.deceased },
      { Line: "Removed — total", Count: result.removed.total },
      { Line: "Expected end of year (start + received − removed)", Count: result.expectedEndOfYearCount },
      { Line: "Actual end of year (from roster)", Count: result.actualEndOfYearCount },
      { Line: "Balances?", Count: result.balances ? "Yes" : `No — gap of ${result.gap}` },
    ];
    downloadCsv("reconciliation-summary.csv", Papa.unparse(rows));
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Reporting reconciliation</h1>
        <p className="text-sm text-neutral-500 mt-1">
          ¶231 already requires this: &ldquo;the church council shall appoint a committee
          to audit the membership record, submitting the report annually to the charge
          conference.&rdquo; This is that committee&apos;s worksheet — it doesn&apos;t
          file anything with the annual conference itself.
        </p>
      </div>

      <RosterUpload onLoaded={setMembers} />

      <div className="flex flex-wrap gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-neutral-500">Audit year</span>
          <input
            type="number"
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-2 py-1.5 w-32"
            value={auditYear}
            onChange={(e) => setAuditYear(Number(e.target.value))}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-neutral-500">Start-of-year professing member count</span>
          <input
            type="number"
            className="rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-2 py-1.5 w-40"
            value={startOfYearCount}
            onChange={(e) => setStartOfYearCount(Number(e.target.value))}
          />
        </label>
      </div>

      {members.length > 0 && (
        <>
          <div className="rounded-lg border border-neutral-300 dark:border-neutral-700 divide-y divide-neutral-200 dark:divide-neutral-800">
            <Row label="Start of year" value={result.startOfYearCount} />
            <Row label="+ Transfers in" value={result.received.transfersIn} />
            <Row label="+ Professed / confirmed" value={result.received.professedOrBaptized} />
            <Row label="+ Restored" value={result.received.restored} />
            <Row label="= Received, total" value={result.received.total} bold />
            <Row label="− Transfers out" value={result.removed.transfersOut} />
            <Row label="− Removed by charge conference action" value={result.removed.removedByAction} />
            <Row label="− Withdrawn" value={result.removed.withdrawn} />
            <Row label="− Deceased" value={result.removed.deceased} />
            <Row label="= Removed, total" value={result.removed.total} bold />
            <Row label="Expected end of year" value={result.expectedEndOfYearCount} bold />
            <Row label="Actual end of year (from roster)" value={result.actualEndOfYearCount} bold />
            <div
              className={`px-3 py-2 text-sm font-medium ${
                result.balances
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-red-700 dark:text-red-400"
              }`}
            >
              {result.balances
                ? "Balances."
                : `Doesn't balance — gap of ${result.gap}. See flagged records below.`}
            </div>
          </div>

          {result.incompleteRecords.length > 0 && (
            <div className="rounded-md bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-800 p-3 text-sm">
              <p className="font-medium text-amber-900 dark:text-amber-200 mb-1">
                {result.incompleteRecords.length} record(s) missing a date or reason
                required by ¶230.1:
              </p>
              <ul className="list-disc list-inside text-amber-900 dark:text-amber-200 space-y-0.5">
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
            className="text-sm rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-1.5"
            onClick={exportSummary}
          >
            Export reconciliation summary
          </button>
        </>
      )}
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: number | string; bold?: boolean }) {
  return (
    <div className={`flex justify-between px-3 py-2 text-sm ${bold ? "font-medium" : ""}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
