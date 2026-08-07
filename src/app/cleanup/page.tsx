"use client";

import Link from "next/link";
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
    <div className="max-w-5xl mx-auto px-6 py-14 space-y-6">
      <header className="space-y-3 max-w-3xl">
        <p className="eyebrow">Worksheet</p>
        <h1 className="display text-4xl">Roll cleanup</h1>
        <p className="prose-body" style={{ color: "var(--fg-muted)" }}>
          This tracks the two-year process in ¶228.2.b for the names that actually
          need it. Most names on an old roll do not — someone who has died, joined
          another church, asked to transfer, or simply moved has a faster and more
          appropriate path.{" "}
          <Link href="/guide#the-paths">
            Work through those first.
          </Link>
        </p>
        <p className="text-sm prose-body" style={{ color: "var(--fg-quiet)" }}>
          Professing members only. ¶228.2.b&rsquo;s procedure is written for the
          professing roll, and Section V gives no parallel process for baptized
          members, so they are listed below but not offered for review.
        </p>
      </header>

      <ChurchInfoPanel info={churchInfo} onChange={setChurchInfo} />
      <RosterUpload
        onLoaded={(m) => {
          setMembers(m);
          setTracks({});
          setSelectedId(null);
        }}
      />

      {members.length > 0 && (
        <>
          <div
            className="flex flex-wrap gap-x-6 gap-y-1 text-sm"
            style={{ color: "var(--fg-muted)" }}
          >
            <span>{professingCount} professing</span>
            <span>{baptizedCount} baptized only, not subject to removal</span>
            <span>{candidateCount} worth looking at</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 items-start">
            <div className="rounded-lg border border-border-hair bg-ivory overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr
                    className="text-left border-b border-border-strong"
                    style={{ color: "var(--fen)" }}
                  >
                    <th className="px-4 py-2.5 font-semibold">Name</th>
                    <th className="px-4 py-2.5 font-semibold">Roll</th>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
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
                        className={`border-t border-border-hair ${
                          eligible ? "cursor-pointer" : ""
                        }`}
                        style={{
                          background:
                            selectedId === m.id ? "var(--bg-sunken)" : undefined,
                          opacity: eligible ? 1 : 0.55,
                        }}
                        onClick={() => eligible && setSelectedId(m.id)}
                      >
                        <td className="px-4 py-2.5">{m.name}</td>
                        <td className="px-4 py-2.5" style={{ color: "var(--fg-muted)" }}>
                          {m.membershipType}
                        </td>
                        <td className="px-4 py-2.5" style={{ color: "var(--fg-muted)" }}>
                          {!eligible
                            ? m.membershipType === "Baptized"
                              ? "Baptized roll"
                              : "Already removed"
                            : hasTrack
                              ? "In review"
                              : candidate
                                ? "Worth a look"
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
                <div className="rounded-lg border border-border-hair bg-ivory p-5">
                  <h2 className="display text-2xl mb-4">{selectedMember.name}</h2>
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
                <div
                  className="rounded-lg border border-dashed border-border-strong p-8 text-sm"
                  style={{ color: "var(--fg-quiet)" }}
                >
                  Choose a professing member to record the situation, the contact
                  attempts, and the charge conference readings.
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-border-hair pt-5">
            <button
              type="button"
              className="btn-secondary text-sm px-4 py-2"
              onClick={() => exportRemovalPacket(members, tracks)}
            >
              Export the paper trail
            </button>
            <button
              type="button"
              className="btn-secondary text-sm px-4 py-2"
              onClick={() => exportRemovedNamesList(members)}
            >
              Export the removed-names list (¶228.2.b(10))
            </button>
          </div>
        </>
      )}
    </div>
  );
}
