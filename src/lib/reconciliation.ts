import type { Member } from "./types";

// ¶231 — Annual Membership Report and Audit. This is the worksheet for the audit
// committee ¶231 already requires the church council to appoint. It doesn't file
// anything with the annual conference itself.

export interface ReconciliationInput {
  startOfYearCount: number;
  auditYear: number;
  members: Member[]; // professing-membership roster only
}

export interface ReconciliationResult {
  startOfYearCount: number;
  received: {
    transfersIn: number;
    professedOrBaptized: number;
    restored: number;
    total: number;
  };
  removed: {
    transfersOut: number;
    removedByAction: number;
    withdrawn: number;
    deceased: number;
    total: number;
  };
  expectedEndOfYearCount: number;
  actualEndOfYearCount: number;
  balances: boolean;
  gap: number;
  incompleteRecords: { member: Member; issue: string }[];
}

function inAuditYear(dateStr: string | undefined, auditYear: number): boolean {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  return !Number.isNaN(d.getTime()) && d.getFullYear() === auditYear;
}

export function reconcile(input: ReconciliationInput): ReconciliationResult {
  const { members, auditYear, startOfYearCount } = input;
  const professing = members.filter((m) => m.membershipType === "Professing");

  let transfersIn = 0;
  let professedOrBaptized = 0;
  let restored = 0;
  let transfersOut = 0;
  let removedByAction = 0;
  let withdrawn = 0;
  let deceased = 0;
  const incompleteRecords: { member: Member; issue: string }[] = [];

  for (const m of professing) {
    if (inAuditYear(m.transferInDate, auditYear)) transfersIn += 1;
    if (inAuditYear(m.dateOfConfirmation, auditYear) && !m.transferInDate) {
      professedOrBaptized += 1;
    }
    if (inAuditYear(m.restorationDate, auditYear)) restored += 1;

    if (inAuditYear(m.transferOutDate, auditYear)) transfersOut += 1;
    if (inAuditYear(m.removalDate, auditYear)) {
      if (m.removalReason === "RemovedByChargeConferenceAction") removedByAction += 1;
      else if (m.removalReason === "WithdrawnUnderCharges" || m.removalReason === "MemberRequestedWithdrawal") {
        withdrawn += 1;
      } else if (m.removalReason === "TransferOut") {
        transfersOut += 1;
      } else if (m.removalReason === "Deceased") {
        deceased += 1;
      } else {
        incompleteRecords.push({
          member: m,
          issue: `Has a removal date in ${auditYear} but no removal reason — can't classify for reconciliation.`,
        });
      }
    }
    if (inAuditYear(m.dateOfDeath, auditYear) && m.removalReason !== "Deceased") {
      deceased += 1;
    }

    // ¶230.1 requires a reason alongside every removal/withdrawal date.
    if (m.removalDate && !m.removalReason) {
      incompleteRecords.push({
        member: m,
        issue: "Removal date on file with no removal reason (¶230.1.e requires both).",
      });
    }
  }

  const receivedTotal = transfersIn + professedOrBaptized + restored;
  const removedTotal = transfersOut + removedByAction + withdrawn + deceased;
  const expectedEndOfYearCount = startOfYearCount + receivedTotal - removedTotal;

  const actualEndOfYearCount = professing.filter((m) => {
    if (!m.removalDate) return true;
    const removalYear = new Date(m.removalDate).getFullYear();
    return Number.isNaN(removalYear) || removalYear > auditYear;
  }).length;

  return {
    startOfYearCount,
    received: {
      transfersIn,
      professedOrBaptized,
      restored,
      total: receivedTotal,
    },
    removed: {
      transfersOut,
      removedByAction,
      withdrawn,
      deceased,
      total: removedTotal,
    },
    expectedEndOfYearCount,
    actualEndOfYearCount,
    balances: expectedEndOfYearCount === actualEndOfYearCount,
    gap: actualEndOfYearCount - expectedEndOfYearCount,
    incompleteRecords,
  };
}
