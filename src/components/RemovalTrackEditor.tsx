"use client";

import { useState } from "react";
import type { ChurchInfo } from "@/lib/churchInfo";
import {
  firstReadingMinuteEntry,
  locationEffortLogNote,
  secondReadingMinuteEntry,
  visitDocumentationNote,
  yearOneLetter,
  yearTwoLetter,
} from "@/lib/letters";
import { genId } from "@/lib/id";
import {
  nextStep,
  readyForChargeConferenceVote,
  requiredAttemptKindForScenario,
  scenarioLabel,
} from "@/lib/removal";
import type {
  ContactAttempt,
  ContactAttemptKind,
  Member,
  RemovalScenario,
  RemovalTrack,
} from "@/lib/types";

const SCENARIOS: RemovalScenario[] = [
  "NegligentButPresent",
  "AbsentKnownAddress",
  "AddressUnknown",
];

function emptyTrack(memberId: string, scenario: RemovalScenario): RemovalTrack {
  return {
    memberId,
    scenario,
    contactAttempts: [],
    chargeConferenceReadings: [],
    recommendedByPastor: false,
    recommendedByEvangelismChair: false,
    completed: false,
  };
}

export function RemovalTrackEditor({
  member,
  track,
  churchInfo,
  onChange,
}: {
  member: Member;
  track: RemovalTrack | undefined;
  churchInfo: ChurchInfo;
  onChange: (track: RemovalTrack) => void;
}) {
  const [letterPreview, setLetterPreview] = useState<string | null>(null);
  const t = track ?? emptyTrack(member.id, "AbsentKnownAddress");

  function update(patch: Partial<RemovalTrack>) {
    onChange({ ...t, ...patch });
  }

  function addAttempt(yearNumber: 1 | 2) {
    const kind = requiredAttemptKindForScenario(t.scenario);
    const attempt: ContactAttempt = {
      id: genId("attempt"),
      date: new Date().toISOString().slice(0, 10),
      kind,
      yearNumber,
    };
    update({ contactAttempts: [...t.contactAttempts, attempt] });
  }

  function updateAttempt(id: string, patch: Partial<ContactAttempt>) {
    update({
      contactAttempts: t.contactAttempts.map((a) =>
        a.id === id ? { ...a, ...patch } : a
      ),
    });
  }

  function removeAttempt(id: string) {
    update({ contactAttempts: t.contactAttempts.filter((a) => a.id !== id) });
  }

  function addReading(readingNumber: 1 | 2) {
    update({
      chargeConferenceReadings: [
        ...t.chargeConferenceReadings,
        {
          id: genId("reading"),
          year: String(new Date().getFullYear()),
          readingNumber,
        },
      ],
    });
  }

  const ctx = {
    memberName: member.name,
    churchName: churchInfo.churchName || "[church name]",
    membershipSecretaryName: churchInfo.membershipSecretaryName || "[membership secretary]",
    membershipSecretaryEmail: churchInfo.membershipSecretaryEmail || "[email]",
    churchPhone: churchInfo.churchPhone || "[phone]",
  };

  const ready = readyForChargeConferenceVote(t);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm text-neutral-500 block mb-1">
          Scenario (¶228.2.b) — a human judgment call, not auto-detected
        </label>
        <select
          className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-2 py-1.5 text-sm"
          value={t.scenario}
          onChange={(e) => update({ scenario: e.target.value as RemovalScenario })}
        >
          {SCENARIOS.map((s) => (
            <option key={s} value={s}>
              {scenarioLabel(s)}
            </option>
          ))}
        </select>
      </div>

      {t.scenario === "NegligentButPresent" && (
        <p className="text-xs text-amber-700 dark:text-amber-400">
          ¶228.2.b(1) requires a <strong>visit</strong> by the church council — a letter
          can only document or follow up that visit, it can&apos;t replace it.
        </p>
      )}

      <div className="rounded-md bg-neutral-100 dark:bg-neutral-900 p-3 text-sm">
        <span className="font-medium">Next step: </span>
        {nextStep(t)}
      </div>

      {([1, 2] as const).map((yearNumber) => (
        <div key={yearNumber} className="border-t border-neutral-200 dark:border-neutral-800 pt-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium">Year {yearNumber} contact log</h4>
            <button
              type="button"
              className="text-xs rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 px-2 py-1"
              onClick={() => addAttempt(yearNumber)}
            >
              + Log attempt
            </button>
          </div>
          <ul className="space-y-2">
            {t.contactAttempts
              .filter((a) => a.yearNumber === yearNumber)
              .map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-2 text-sm">
                  <input
                    type="date"
                    className="rounded border border-neutral-300 dark:border-neutral-700 bg-transparent px-1.5 py-0.5"
                    value={a.date}
                    onChange={(e) => updateAttempt(a.id, { date: e.target.value })}
                  />
                  <select
                    className="rounded border border-neutral-300 dark:border-neutral-700 bg-transparent px-1.5 py-0.5"
                    value={a.kind}
                    onChange={(e) =>
                      updateAttempt(a.id, { kind: e.target.value as ContactAttemptKind })
                    }
                  >
                    {(["Visit", "Letter", "Email", "Phone", "LocationEffort"] as const).map(
                      (k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      )
                    )}
                  </select>
                  <input
                    className="flex-1 min-w-[8rem] rounded border border-neutral-300 dark:border-neutral-700 bg-transparent px-1.5 py-0.5"
                    placeholder="by / notes"
                    value={a.notes ?? ""}
                    onChange={(e) => updateAttempt(a.id, { notes: e.target.value })}
                  />
                  <button
                    type="button"
                    className="text-xs text-red-600"
                    onClick={() => removeAttempt(a.id)}
                  >
                    remove
                  </button>
                </li>
              ))}
            {t.contactAttempts.filter((a) => a.yearNumber === yearNumber).length === 0 && (
              <li className="text-xs text-neutral-400">No attempts logged yet.</li>
            )}
          </ul>
        </div>
      ))}

      <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-medium">Charge conference minute entries (¶228.2.b(4))</h4>
          <div className="flex gap-2">
            <button
              type="button"
              className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
              onClick={() => addReading(1)}
            >
              + First reading
            </button>
            <button
              type="button"
              className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
              onClick={() => addReading(2)}
            >
              + Second reading
            </button>
          </div>
        </div>
        <ul className="text-sm space-y-1">
          {t.chargeConferenceReadings.map((r) => (
            <li key={r.id}>
              Reading {r.readingNumber} — {r.year}
            </li>
          ))}
          {t.chargeConferenceReadings.length === 0 && (
            <li className="text-xs text-neutral-400">No readings entered yet.</li>
          )}
        </ul>
      </div>

      <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4 space-y-2">
        <h4 className="text-sm font-medium">Joint recommendation (¶228.2.b(4))</h4>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={t.recommendedByPastor}
            onChange={(e) => update({ recommendedByPastor: e.target.checked })}
          />
          Recommended by pastor
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={t.recommendedByEvangelismChair}
            onChange={(e) => update({ recommendedByEvangelismChair: e.target.checked })}
          />
          Recommended by evangelism ministry chairperson
        </label>
        <label className="flex flex-col gap-1 text-sm max-w-xs">
          <span className="text-neutral-500">Charge conference vote date</span>
          <input
            type="date"
            className="rounded border border-neutral-300 dark:border-neutral-700 bg-transparent px-1.5 py-0.5"
            value={t.votedDate ?? ""}
            onChange={(e) => update({ votedDate: e.target.value || undefined })}
          />
        </label>
        {ready && !t.votedDate && (
          <p className="text-xs text-emerald-700 dark:text-emerald-400">
            All prerequisites met — ready for an individual charge conference vote.
          </p>
        )}
      </div>

      <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4">
        <h4 className="text-sm font-medium mb-2">Sample correspondence</h4>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
            onClick={() => setLetterPreview(yearOneLetter(ctx))}
          >
            Year 1 letter
          </button>
          <button
            type="button"
            className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
            onClick={() => setLetterPreview(yearTwoLetter(ctx))}
          >
            Year 2 letter
          </button>
          <button
            type="button"
            className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
            onClick={() => setLetterPreview(visitDocumentationNote(ctx))}
          >
            Visit documentation
          </button>
          <button
            type="button"
            className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
            onClick={() => setLetterPreview(locationEffortLogNote(ctx))}
          >
            Location-effort log
          </button>
          <button
            type="button"
            className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
            onClick={() => setLetterPreview(firstReadingMinuteEntry([member.name]))}
          >
            First-reading minute text
          </button>
          <button
            type="button"
            className="text-xs rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1"
            onClick={() => setLetterPreview(secondReadingMinuteEntry([member.name]))}
          >
            Second-reading minute text
          </button>
        </div>
        {letterPreview && (
          <div className="mt-3 rounded-md border border-neutral-300 dark:border-neutral-700 p-3">
            <div className="flex justify-between items-start gap-2 mb-2">
              <span className="text-xs text-neutral-500">
                Starting point only — edit before sending. Not Discipline-mandated wording.
              </span>
              <button
                type="button"
                className="text-xs shrink-0"
                onClick={() => navigator.clipboard?.writeText(letterPreview)}
              >
                Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm font-sans">{letterPreview}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
