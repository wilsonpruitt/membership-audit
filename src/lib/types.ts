// Data model per PLAN.md, sourced from Book of Discipline ¶230.1 (Membership Record
// fields), ¶230.3-6 (required rolls), ¶228.2.b (removal procedure), ¶215 (membership
// types). See ~/church-documents for primary-text lookup (./bod.py).

export type MembershipType = "Professing" | "Baptized"; // ¶215 — peer types only.
// "Constituent" is NOT a membership type here — it's a separate roll (¶230.3), modeled
// below as ConstituencyRollEntry.

export type RemovalReason =
  | "RemovedByChargeConferenceAction" // ¶228.2.b(4)
  | "WithdrawnUnderCharges" // ¶228.2.b(9), ¶2720.3
  | "MemberRequestedWithdrawal" // ¶228.2.b(1)(d)
  | "TransferOut"
  | "Deceased";

export interface Member {
  id: string;
  name: string;
  membershipType: MembershipType;
  dateOfBirth?: string;
  placeOfBirth?: string;
  address?: string;
  dateOfBaptism?: string;
  baptizingPastor?: string;
  sponsors?: string;
  dateOfConfirmation?: string;
  confirmingPastor?: string;
  transferInDate?: string;
  sendingChurch?: string;
  receivingPastor?: string;
  transferOutDate?: string;
  receivingChurch?: string;
  receivingChurchAddress?: string;
  removalDate?: string;
  removalReason?: RemovalReason;
  removalReasonDetail?: string; // e.g. "Address Unknown" per ¶228.2.b(3)
  restorationDate?: string;
  restoringPastor?: string;
  dateOfDeath?: string;
  funeralDate?: string;
  funeralPlace?: string;
  burialPlace?: string;
  officiatingPastor?: string;
  notes?: string;
  // Not present in the Discipline's field list — used only to drive Workflow 2's
  // reconciliation math when a roster has no other way to date a member's join.
  lastActivityDate?: string;
}

// ¶228.2.b — the three scenarios, each with a different required contact instrument.
export type RemovalScenario =
  | "NegligentButPresent" // §1 — resident, not participating. Contact = VISIT.
  | "AbsentKnownAddress" // §2 — moved away, not participating there. Contact = letter.
  | "AddressUnknown"; // §3 — can't locate. Contact = location-effort log.

export type ContactAttemptKind =
  | "Visit"
  | "Letter"
  | "Email"
  | "Phone"
  | "LocationEffort";

export interface ContactAttempt {
  id: string;
  date: string;
  kind: ContactAttemptKind;
  yearNumber: 1 | 2;
  by?: string;
  notes?: string;
}

export interface ChargeConferenceReading {
  id: string;
  year: string;
  date?: string;
  readingNumber: 1 | 2;
  voted?: boolean;
  voteResult?: "Approved" | "Deferred";
}

// One per flagged professing member — drives Workflow 1's checklist.
export interface RemovalTrack {
  memberId: string;
  scenario: RemovalScenario;
  contactAttempts: ContactAttempt[];
  chargeConferenceReadings: ChargeConferenceReading[];
  recommendedByPastor: boolean;
  recommendedByEvangelismChair: boolean;
  votedDate?: string;
  completed: boolean;
}

// ¶228.2.b(10) — post-removal continuity list. Framed as care-continuity, not
// re-engagement: the point is forwarding pastoral responsibility to the church where
// the person now lives, not pulling them back to this one.
export interface RemovedNamesListEntry {
  memberId: string;
  removalDate: string;
  removalReason: RemovalReason;
  lastKnownAddress?: string;
  councilReviewDates: string[];
  forwardedToChurch?: string;
  forwardedDate?: string;
}

// ¶227, ¶230.5-6 — tracked separately; does not touch the host church's statistical
// membership count (the home church still counts these people).
export interface AffiliateAssociateRollEntry {
  id: string;
  memberName: string;
  type: "Affiliate" | "Associate";
  homeChurch?: string;
  notes?: string;
}

// ¶230.3 — non-members under the local church's pastoral responsibility.
export interface ConstituencyRollEntry {
  id: string;
  name: string;
  address?: string;
  notes?: string;
}
