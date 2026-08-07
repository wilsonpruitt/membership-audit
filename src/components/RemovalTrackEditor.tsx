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

const inputClass =
  "rounded-md border border-border-strong bg-parchment px-2 py-1 text-sm";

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
    membershipSecretaryName:
      churchInfo.membershipSecretaryName || "[membership secretary]",
    membershipSecretaryEmail: churchInfo.membershipSecretaryEmail || "[email]",
    churchPhone: churchInfo.churchPhone || "[phone]",
  };

  const ready = readyForChargeConferenceVote(t);

  const letterButtons: [string, string][] = [
    ["Year 1 letter", yearOneLetter(ctx)],
    ["Year 2 letter", yearTwoLetter(ctx)],
    ["Visit documentation", visitDocumentationNote(ctx)],
    ["Location-effort log", locationEffortLogNote(ctx)],
    ["First-reading minute text", firstReadingMinuteEntry([member.name])],
    ["Second-reading minute text", secondReadingMinuteEntry([member.name])],
  ];

  return (
    <div className="space-y-5">
      <div>
        <label
          className="text-sm block mb-1.5"
          style={{ color: "var(--fg-muted)" }}
        >
          Which situation applies (¶228.2.b). This is a judgment for the church to
          make, not something the worksheet infers.
        </label>
        <select
          className={`w-full ${inputClass}`}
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
        <p
          className="text-sm rounded-md px-4 py-3"
          style={{ background: "var(--warn-bg)", color: "#6b4a1a" }}
        >
          ¶228.2.b(1) has the church council <strong>visit</strong> the member. A
          letter can document or follow up that visit but does not replace it.
        </p>
      )}

      <div
        className="rounded-md px-4 py-3 text-sm"
        style={{ background: "var(--bg-sunken)" }}
      >
        <span className="font-semibold" style={{ color: "var(--fen)" }}>
          Next step.{" "}
        </span>
        {nextStep(t)}
      </div>

      {([1, 2] as const).map((yearNumber) => (
        <div key={yearNumber} className="border-t border-border-hair pt-4">
          <div className="flex items-center justify-between mb-2.5">
            <h4 className="text-sm font-semibold" style={{ color: "var(--fen)" }}>
              Year {yearNumber} contact log
            </h4>
            <button
              type="button"
              className="btn-secondary text-xs px-2.5 py-1"
              onClick={() => addAttempt(yearNumber)}
            >
              Log an attempt
            </button>
          </div>
          <ul className="space-y-2">
            {t.contactAttempts
              .filter((a) => a.yearNumber === yearNumber)
              .map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-2 text-sm">
                  <input
                    type="date"
                    className={inputClass}
                    value={a.date}
                    onChange={(e) => updateAttempt(a.id, { date: e.target.value })}
                  />
                  <select
                    className={inputClass}
                    value={a.kind}
                    onChange={(e) =>
                      updateAttempt(a.id, {
                        kind: e.target.value as ContactAttemptKind,
                      })
                    }
                  >
                    {(
                      ["Visit", "Letter", "Email", "Phone", "LocationEffort"] as const
                    ).map((k) => (
                      <option key={k} value={k}>
                        {k === "LocationEffort" ? "Location effort" : k}
                      </option>
                    ))}
                  </select>
                  <input
                    className={`flex-1 min-w-[8rem] ${inputClass}`}
                    placeholder="Who, and what happened"
                    value={a.notes ?? ""}
                    onChange={(e) => updateAttempt(a.id, { notes: e.target.value })}
                  />
                  <button
                    type="button"
                    className="text-xs"
                    style={{ color: "var(--danger)" }}
                    onClick={() => removeAttempt(a.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            {t.contactAttempts.filter((a) => a.yearNumber === yearNumber).length ===
              0 && (
              <li className="text-sm" style={{ color: "var(--fg-quiet)" }}>
                Nothing logged yet.
              </li>
            )}
          </ul>
        </div>
      ))}

      <div className="border-t border-border-hair pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <h4 className="text-sm font-semibold" style={{ color: "var(--fen)" }}>
            Charge conference minutes (¶228.2.b(4))
          </h4>
          <div className="flex gap-2">
            <button
              type="button"
              className="btn-secondary text-xs px-2.5 py-1"
              onClick={() => addReading(1)}
            >
              First reading
            </button>
            <button
              type="button"
              className="btn-secondary text-xs px-2.5 py-1"
              onClick={() => addReading(2)}
            >
              Second reading
            </button>
          </div>
        </div>
        <ul className="text-sm space-y-1" style={{ color: "var(--fg-muted)" }}>
          {t.chargeConferenceReadings.map((r) => (
            <li key={r.id}>
              Reading {r.readingNumber} — {r.year}
            </li>
          ))}
          {t.chargeConferenceReadings.length === 0 && (
            <li style={{ color: "var(--fg-quiet)" }}>Nothing entered yet.</li>
          )}
        </ul>
      </div>

      <div className="border-t border-border-hair pt-4 space-y-2.5">
        <h4 className="text-sm font-semibold" style={{ color: "var(--fen)" }}>
          Joint recommendation (¶228.2.b(4))
        </h4>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={t.recommendedByPastor}
            onChange={(e) => update({ recommendedByPastor: e.target.checked })}
          />
          Recommended by the pastor
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={t.recommendedByEvangelismChair}
            onChange={(e) =>
              update({ recommendedByEvangelismChair: e.target.checked })
            }
          />
          Recommended by the evangelism ministry chairperson
        </label>
        <label className="flex flex-col gap-1 text-sm max-w-xs pt-1">
          <span style={{ color: "var(--fg-muted)" }}>
            Date of the charge conference vote
          </span>
          <input
            type="date"
            className={inputClass}
            value={t.votedDate ?? ""}
            onChange={(e) => update({ votedDate: e.target.value || undefined })}
          />
        </label>
        {ready && !t.votedDate && (
          <p className="text-sm" style={{ color: "var(--ok)" }}>
            Everything ¶228.2.b requires is recorded. This name can go to a vote,
            considered individually.
          </p>
        )}
      </div>

      <div className="border-t border-border-hair pt-4">
        <h4 className="text-sm font-semibold mb-2.5" style={{ color: "var(--fen)" }}>
          Correspondence and minute wording
        </h4>
        <div className="flex flex-wrap gap-2">
          {letterButtons.map(([label, text]) => (
            <button
              key={label}
              type="button"
              className="btn-secondary text-xs px-2.5 py-1"
              onClick={() => setLetterPreview(text)}
            >
              {label}
            </button>
          ))}
        </div>
        {letterPreview && (
          <div className="mt-3 rounded-lg border border-border-hair bg-parchment p-4">
            <div className="flex justify-between items-start gap-3 mb-2">
              <span className="text-xs" style={{ color: "var(--fg-quiet)" }}>
                A starting point, not required wording. Edit it before it goes out.
              </span>
              <button
                type="button"
                className="text-xs shrink-0"
                style={{ color: "var(--fen)" }}
                onClick={() => navigator.clipboard?.writeText(letterPreview)}
              >
                Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm font-sans leading-relaxed">
              {letterPreview}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
