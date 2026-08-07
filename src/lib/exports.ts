import Papa from "papaparse";
import { downloadCsv } from "./csv";
import { scenarioLabel } from "./removal";
import type { Member, RemovalTrack } from "./types";

// ¶231's audit committee (or a DS) paper trail — every step, every date, per member.
export function exportRemovalPacket(members: Member[], tracks: Record<string, RemovalTrack>) {
  const rows: Record<string, string | number>[] = [];
  for (const member of members) {
    const track = tracks[member.id];
    if (!track) continue;
    const attemptsSummary = track.contactAttempts
      .map((a) => `${a.date} (${a.kind}, Yr ${a.yearNumber})`)
      .join("; ");
    const readingsSummary = track.chargeConferenceReadings
      .map((r) => `Reading ${r.readingNumber}: ${r.year}`)
      .join("; ");
    rows.push({
      Name: member.name,
      Scenario: scenarioLabel(track.scenario),
      "Contact Attempts": attemptsSummary,
      "Charge Conference Readings": readingsSummary,
      "Recommended by Pastor": track.recommendedByPastor ? "Yes" : "No",
      "Recommended by Evangelism Chair": track.recommendedByEvangelismChair ? "Yes" : "No",
      "Vote Date": track.votedDate ?? "",
      Status: track.votedDate ? "Removal complete" : "In process",
    });
  }
  downloadCsv("removal-packet.csv", Papa.unparse(rows));
}

// ¶228.2.b(10) — post-removal continuity list: reviewed by council at least annually,
// with names/addresses of those who moved forwarded to their new community's church.
// Framed as care-continuity, not a re-engagement list for this church.
export function exportRemovedNamesList(members: Member[]) {
  const removed = members.filter((m) => m.removalDate);
  const rows = removed.map((m) => ({
    Name: m.name,
    "Removal Date": m.removalDate ?? "",
    "Removal Reason": m.removalReason ?? m.removalReasonDetail ?? "",
    "Last Known Address": m.address ?? "",
    "Forwarded to Church": "",
    "Forwarded Date": "",
  }));
  downloadCsv("removed-names-list.csv", Papa.unparse(rows));
}
