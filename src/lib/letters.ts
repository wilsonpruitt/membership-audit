// Sample correspondence per PLAN.md — drafting starting points, not Discipline-mandated
// wording. Tone is deliberately neutral/administrative: no "we miss you," no pitch to
// return. Every letter is from the membership secretary/church council, never the pastor
// alone, reflecting ¶228.2.b's shared ownership between pastor and membership secretary
// (report to council, §1) and pastor and evangelism ministry chair (recommendation, §4).

export interface LetterContext {
  memberName: string;
  churchName: string;
  membershipSecretaryName: string;
  membershipSecretaryEmail: string;
  churchPhone: string;
}

const FOUR_OPTIONS = `1. Reaffirm your membership and reconnect with the congregation here.
2. Request a transfer to another United Methodist church where you're now active.
3. Request a transfer to a church of another denomination.
4. Request that your name be withdrawn from our roll.`;

// Template A — Year 1, Scenario 2 (absent, known address). For Scenario 1 this may only
// document/follow up the required in-person visit — it can't substitute for it.
export function yearOneLetter(ctx: LetterContext): string {
  return `Subject: A question about your membership at ${ctx.churchName}

Dear ${ctx.memberName},

Our records show your name on the membership roll of ${ctx.churchName}, and our church council's annual review found we haven't had contact with you in some time.

As part of our regular membership records review, we're asking each member in this situation to let us know which of the following you'd like:

${FOUR_OPTIONS}

If we don't hear from you, your name will remain on our roll and we'll follow up again next year before any further action is considered, per our denomination's policies (Book of Discipline ¶228.2.b).

Please reply to ${ctx.membershipSecretaryEmail} or call ${ctx.churchPhone} with your preference, or simply to update us on how to reach you.

${ctx.membershipSecretaryName}, Membership Secretary
${ctx.churchName}`;
}

// Template B — Year 2 letter, same scenario.
export function yearTwoLetter(ctx: LetterContext): string {
  return `Subject: Second notice — your membership at ${ctx.churchName}

Dear ${ctx.memberName},

Last year we reached out about your name on the membership roll of ${ctx.churchName}. We haven't heard back, so we're writing once more before our charge conference considers the status of names on our roll this year, as our second consecutive annual notice under Book of Discipline ¶228.2.b.

The same options are still open to you:

${FOUR_OPTIONS}

If we don't hear from you, your name will be presented to charge conference for possible removal from the roll, with the record kept so that reaffirming membership later is always possible.

${ctx.membershipSecretaryName}, Membership Secretary
${ctx.churchName}`;
}

export function firstReadingMinuteEntry(memberNames: string[]): string {
  return `The following name(s) are entered for the first of two required annual readings under Book of Discipline ¶228.2.b, having had no response to outreach from the church: ${memberNames.join(", ")}. No action is requested at this time; each name will be reviewed again at next year's charge conference.`;
}

export function secondReadingMinuteEntry(memberNames: string[]): string {
  return `The following name(s), entered for a second consecutive year under Book of Discipline ¶228.2.b, are recommended by the pastor and the evangelism ministry chairperson for removal from the roll of professing members, each name considered individually: ${memberNames.join(", ")}. [Record vote per name.]`;
}

export function visitDocumentationNote(ctx: LetterContext): string {
  return `Visit documentation — ${ctx.memberName}

Per Book of Discipline ¶228.2.b(1), the church council visited ${ctx.memberName} to make clear that, while their name remains on the roll of ${ctx.churchName}, membership in The United Methodist Church calls for active participation. The following options were presented:

${FOUR_OPTIONS}

Record who made the visit, the date, and the member's response (if any) in the contact log.`;
}

export function locationEffortLogNote(ctx: LetterContext): string {
  return `Location-effort log entry — ${ctx.memberName}

No address is currently on file. Per Book of Discipline ¶228.2.b(3), the membership secretary and evangelism ministry group chairperson should log each attempt to locate this member (e.g., mail returned, directory search, contact with known family or friends, social media search) at least once per year for two years before this name can proceed toward a charge conference reading with "Reason: Address Unknown."`;
}
