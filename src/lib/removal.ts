import type { ContactAttempt, Member, RemovalScenario, RemovalTrack } from "./types";

// ¶228.2.b — professing members only. There is no parallel removal procedure for the
// baptized roll in Section V, and statistical membership is the professing roll anyway
// (¶215). Never suggest a removal scenario for a Baptized-type member.
export function isEligibleForRemovalReview(member: Member): boolean {
  return member.membershipType === "Professing" && !member.removalDate;
}

// The tool doesn't guess a scenario automatically from roster data alone — whether
// someone is "negligent but present," "absent at a known address," or "address unknown"
// is a judgment the membership secretary/pastor make, not something a CSV column
// reliably encodes. This just flags who's a *candidate* for review; a human assigns the
// scenario in the UI.
export function isCandidateForReview(member: Member, asOfYear: number): boolean {
  if (!isEligibleForRemovalReview(member)) return false;
  if (!member.lastActivityDate) return true; // no record of participation — needs review
  const lastActivity = new Date(member.lastActivityDate);
  if (Number.isNaN(lastActivity.getTime())) return true;
  const yearsSinceActivity = asOfYear - lastActivity.getFullYear();
  return yearsSinceActivity >= 1;
}

export function requiredAttemptKindForScenario(
  scenario: RemovalScenario
): "Visit" | "Letter" | "LocationEffort" {
  switch (scenario) {
    case "NegligentButPresent":
      // ¶228.2.b(1): "the pastor and the membership secretary shall report that
      // member's name to the church council... It shall visit the member."
      return "Visit";
    case "AbsentKnownAddress":
      return "Letter";
    case "AddressUnknown":
      return "LocationEffort";
  }
}

export function scenarioLabel(scenario: RemovalScenario): string {
  switch (scenario) {
    case "NegligentButPresent":
      return "Resident, not participating (¶228.2.b §1) — requires a visit";
    case "AbsentKnownAddress":
      return "Moved away, known address (¶228.2.b §2) — requires correspondence";
    case "AddressUnknown":
      return "Address unknown (¶228.2.b §3) — requires a location-effort log";
  }
}

function attemptsForYear(track: RemovalTrack, year: 1 | 2): ContactAttempt[] {
  return track.contactAttempts.filter((a) => a.yearNumber === year);
}

export function yearComplete(track: RemovalTrack, year: 1 | 2): boolean {
  const attempts = attemptsForYear(track, year);
  if (attempts.length === 0) return false;
  const requiredKind = requiredAttemptKindForScenario(track.scenario);
  // Scenario 1 specifically requires a visit each year — a letter doesn't satisfy it.
  if (track.scenario === "NegligentButPresent") {
    return attempts.some((a) => a.kind === "Visit");
  }
  return attempts.some((a) => a.kind === requiredKind || a.kind === "Email" || a.kind === "Phone");
}

export function readyForChargeConferenceVote(track: RemovalTrack): boolean {
  const twoReadings =
    track.chargeConferenceReadings.filter((r) => r.readingNumber === 1).length > 0 &&
    track.chargeConferenceReadings.filter((r) => r.readingNumber === 2).length > 0;
  return (
    yearComplete(track, 1) &&
    yearComplete(track, 2) &&
    twoReadings &&
    track.recommendedByPastor &&
    track.recommendedByEvangelismChair
  );
}

export function nextStep(track: RemovalTrack): string {
  if (!yearComplete(track, 1)) {
    const kind = requiredAttemptKindForScenario(track.scenario);
    return `Log the required Year 1 ${kind.toLowerCase()}.`;
  }
  const hasFirstReading = track.chargeConferenceReadings.some((r) => r.readingNumber === 1);
  if (!hasFirstReading) {
    return "Enter the name in this year's charge conference minutes (first reading, ¶228.2.b(4)).";
  }
  if (!yearComplete(track, 2)) {
    const kind = requiredAttemptKindForScenario(track.scenario);
    return `Log the required Year 2 ${kind.toLowerCase()}.`;
  }
  const hasSecondReading = track.chargeConferenceReadings.some((r) => r.readingNumber === 2);
  if (!hasSecondReading) {
    return "Enter the name in next year's charge conference minutes (second reading).";
  }
  if (!track.recommendedByPastor || !track.recommendedByEvangelismChair) {
    return "Get the joint recommendation from the pastor and the evangelism ministry chairperson (¶228.2.b(4)).";
  }
  if (!track.votedDate) {
    return "Ready for charge conference vote — each name considered individually.";
  }
  return "Removal complete — update the member record and add to the removed-names list (¶228.2.b(10)).";
}
