"use client";

import { useMemo, useState } from "react";
import { ChurchInfoPanel } from "@/components/ChurchInfoPanel";
import { RemovalTrackEditor } from "@/components/RemovalTrackEditor";
import { RosterUpload } from "@/components/RosterUpload";
import { EMPTY_CHURCH_INFO } from "@/lib/churchInfo";
import { exportRemovalPacket, exportRemovedNamesList } from "@/lib/exports";
import { isCandidateForReview, isEligibleForRemovalReview } from "@/lib/removal";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import type { Member, RemovalTrack } from "@/lib/types";

// Module-level so these are referentially stable across renders — useLocalStorageState
// (backed by useSyncExternalStore) needs a stable `initial` reference, not a fresh
// literal on every render.
const NO_MEMBERS: Member[] = [];
const NO_TRACKS: Record<string, RemovalTrack> = {};

export default function CleanupPage() {
  const [members, setMembers] = useLocalStorageState<Member[]>(
    "membership-audit:cleanup:members",
    NO_MEMBERS
  );
  const [tracks, setTracks] = useLocalStorageState<Record<string, RemovalTrack>>(
    "membership-audit:cleanup:tracks",
    NO_TRACKS
  );
  const [churchInfo, setChurchInfo] = useLocalStorageState(
    "membership-audit:churchInfo",
    EMPTY_CHURCH_INFO
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const asOfYear = new Date().getFullYear();

  const { baptizedCount, professingCount, candidateCount } = useMemo(() => {
    let baptizedCount = 0;
    let professingCount = 0;
    let candidateCount = 0;
    for (const m of members) {
      if (m.membershipType === "Baptized") baptizedCount += 1;
      if (m.membershipType === "Professing") professingCount += 1;
      if (isCandidateForReview(m, asOfYear)) candidateCount += 1;
    }
    return { baptizedCount, professingCount, candidateCount };
  }, [members, asOfYear]);

  const selectedMember = members.find((m) => m.id === selectedId) ?? null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Roll cleanup</h1>
        <p className="text-sm text-neutral-500 mt-1">
          Encodes ¶228.2.b — professing members only. There is no removal procedure for
          the baptized roll in this section of the Discipline, so baptized-only members
          are excluded from review below by design, not by oversight.
        </p>
      </div>

      <ChurchInfoPanel info={churchInfo} onChange={setChurchInfo} />
      <RosterUpload onLoaded={(m) => { setMembers(m); setTracks({}); setSelectedId(null); }} />

      {members.length > 0 && (
        <>
          <div className="flex flex-wrap gap-4 text-sm text-neutral-500">
            <span>{professingCount} professing member(s)</span>
            <span>{baptizedCount} baptized-only member(s) — not eligible for removal review</span>
            <span>{candidateCount} candidate(s) for review</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-neutral-300 dark:border-neutral-700 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-neutral-100 dark:bg-neutral-900 text-left">
                  <tr>
                    <th className="px-3 py-2">Name</th>
                    <th className="px-3 py-2">Type</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => {
                    const eligible = isEligibleForRemovalReview(m);
                    const candidate = isCandidateForReview(m, asOfYear);
                    const hasTrack = Boolean(tracks[m.id]);
                    return (
                      <tr
                        key={m.id}
                        className={`border-t border-neutral-200 dark:border-neutral-800 ${
                          eligible ? "cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900" : "opacity-50"
                        } ${selectedId === m.id ? "bg-neutral-50 dark:bg-neutral-900" : ""}`}
                        onClick={() => eligible && setSelectedId(m.id)}
                      >
                        <td className="px-3 py-2">{m.name}</td>
                        <td className="px-3 py-2">{m.membershipType}</td>
                        <td className="px-3 py-2 text-xs">
                          {!eligible
                            ? m.membershipType === "Baptized"
                              ? "Not eligible (baptized roll)"
                              : "Already removed"
                            : hasTrack
                              ? "In review"
                              : candidate
                                ? "Candidate"
                                : "Active"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div>
              {selectedMember ? (
                <div className="rounded-lg border border-neutral-300 dark:border-neutral-700 p-4">
                  <h3 className="font-medium mb-3">{selectedMember.name}</h3>
                  <RemovalTrackEditor
                    member={selectedMember}
                    track={tracks[selectedMember.id]}
                    churchInfo={churchInfo}
                    onChange={(track) =>
                      setTracks({ ...tracks, [selectedMember.id]: track })
                    }
                  />
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 p-6 text-sm text-neutral-400">
                  Select a professing member on the left to review their removal
                  scenario and checklist.
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-neutral-200 dark:border-neutral-800 pt-4">
            <button
              type="button"
              className="text-sm rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-1.5"
              onClick={() => exportRemovalPacket(members, tracks)}
            >
              Export removal packet (¶231 paper trail)
            </button>
            <button
              type="button"
              className="text-sm rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-1.5"
              onClick={() => exportRemovedNamesList(members)}
            >
              Export removed-names list (¶228.2.b(10))
            </button>
          </div>
        </>
      )}
    </div>
  );
}
