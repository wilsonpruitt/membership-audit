# Membership Audit (working name) — scope + build plan

Free, standalone Wroot Labs tool. Self-service for local-church staff (secretary/pastor)
running their own membership roll audit — no Circuit dependency, no login-gated data pull.
Fits the existing free-tier acquisition pattern (Clara/Charles/Teller/MinistryShare):
give away something genuinely useful, let it be the marketing.

## Why this shape, and what it is NOT

- **Not Circuit.** Circuit is Covenant's internal ChMS and never gets product/pricing
  ambitions. This tool doesn't read Circuit data or assume any ChMS — input is a CSV
  export from whatever system the church already uses (or manual entry for small rolls).
- **Not a reporting/filing tool.** It doesn't submit anything to the annual conference.
  It tells a church "here's what your roll says, here's what looks off, here's the
  Discipline-correct next step" — the human still acts.
- **Two workflows, not one.** Discern's `required-umc-track` vs `elective` split taught us
  that discipline-adjacent tools fail when they blur "this is a hard rule" with "this is
  a judgment call." Same principle here — keep roll-cleanup (procedural, ¶-driven) and
  reporting-reconciliation (arithmetic, form-driven) as separate modes, not one blended
  score.
- **Administrative record-keeping, not evangelism, and not the pastor's job alone.**
  ¶228.2.b itself distributes the work: the pastor *and* the membership secretary report
  to church council (§1); the recommendation to remove is made jointly by the pastor *and*
  the evangelism ministry chairperson (§4). This tool is the membership secretary's and
  church council's tool as much as the pastor's — copy and UI should never default to
  "your" tasks meaning the pastor's. And it should not be sold, or read, as a
  re-engagement/outreach campaign. **A membership audit does not bring people back to
  church.** Its entire purpose is that the *record* accurately reflects who the church's
  membership actually is, so the roll and the ¶231 report are honest — full stop. Any
  copy that frames a flagged member as a "recruitment target" or the checklist as a "win
  back" campaign is scope creep and should be cut. See guardrails and sample
  correspondence below.

## Scope (confirmed 2026-08-07)

1. **Roll cleanup workflow** — walks a church through removing members correctly:
   nonresident members, members who have not participated for the required period,
   members who request removal — the required notice, waiting period, and Charge
   Conference/pastor-and-committee action, in the right order, with a paper trail.
2. **Reporting reconciliation** — checks that the roll's arithmetic supports what
   the church is reporting: start-of-year + received (profession/transfer in/restored)
   − removed (transfer out/withdrawn/removed/deceased) = end-of-year, flags mismatches
   before they hit the annual conference statistical tables.
3. **Audience v1: single church, self-service.** No district rollup, no multi-church
   dashboard. If a district wants to run it across churches, that's a v2 conversation —
   don't build for it now.

## Verified citations (pulled directly from `~/church-documents`, 2026-08-07)

`~/church-documents` holds the full structured 2024 Discipline (757 ¶¶) with a CLI
(`./bod.py`) for exact lookup and keyword search — use this, not web search or training
memory, for any future citation work. Confirmed paragraphs, Section V "Church Membership":

- **¶215** — Definition of Membership (baptized + professing membership)
- **¶227** — Affiliate Membership / Associate Membership (temporary-residence enrollment;
  affiliate = UM/concordat-church member, associate = other-denomination member; neither
  counts toward the host church's statistical roll — the home church still counts them)
- **¶228.2.b** — **The actual removal-from-roll procedure.** Not ¶233 as I'd guessed
  before checking. Three tracks by scenario (negligent-but-present, known-address-but-
  absent, address-unknown), each requiring: annual contact attempts over **two years**,
  entry in the charge conference minutes for **two consecutive years**, then removal by
  **charge conference vote** on recommendation of pastor + evangelism ministry chair.
  Record gets annotated "Removed by Charge Conference Action" (+ "Reason: Address Unknown"
  if applicable). This is the checklist Workflow 1 should encode step-by-step.
- **¶230** — Membership Records: the exact fields a record must carry (name, DOB, address,
  baptism/confirmation dates, transfer in/out dates, removal/withdrawal date+reason,
  restoration date, death/funeral info) plus the four required rolls (Membership,
  Constituency, Affiliate, Associate). This should drive the CSV schema directly.
- **¶231** — **Annual Membership Report and Audit.** The pastor reports received/removed
  names annually to charge conference; **"the church council shall appoint a committee to
  audit the membership record, submitting the report annually to the charge conference."**
  This is the paragraph that makes the tool's existence make sense — churches are already
  required to do this audit every year; the tool just helps them do it well.
- **¶234** — Membership Secretary: the charge-conference-appointed role that keeps the
  records under ¶230 and reports to church council at least annually. Useful as the
  tool's implied persona/audience.

Resolved: checked `-k constituency`. The Discipline itself doesn't define a "Constituent"
*membership type* — ¶230.3 defines a **Constituency Roll**, a separate list of
non-members (unbaptized children, other nonmembers with pastoral responsibility) kept
alongside, not merged into, the Membership Record. Circuit's five-type taxonomy
(Professing/Baptized/Affiliate/Associate/Constituent — [[feedback_umc-membership]]) is a
useful simplification for app purposes but "Constituent" should be modeled as **a
separate roll**, not a peer membership type, to stay faithful to ¶230. Reflected in the
data model below.

## Core data model (per ¶230.1 fields + ¶230.3–6 rolls)

```
Member                              # ¶230.1 — Membership Record
  name
  membershipType     Professing | Baptized      # peer types per ¶215; NOT incl. Constituent
  dateOfBirth, placeOfBirth
  address
  dateOfBaptism, baptizingPastor, sponsors
  dateOfConfirmation, confirmingPastor, sponsors # profession of faith
  transferInDate, sendingChurch, receivingPastor (nullable)
  transferOutDate, receivingChurch, receivingChurchAddress (nullable)
  removalDate, removalReason        # ¶228.2.b: "Removed by Charge Conference Action"
                                     #   (+ "Reason: Address Unknown" per §(3))
                                     #   | "Withdrawn under charges" per §(9)
                                     #   | member-requested withdrawal | Deceased
  restorationDate, restoringPastor (nullable)   # ¶230.1.f
  dateOfDeath, funeralDate, funeralPlace, burialPlace, officiatingPastor (nullable)

RemovalTrack (¶228.2.b — one per flagged member, drives Workflow 1's checklist;
              PROFESSING members only — see Workflow 1 scope note)
  member
  scenario           NegligentButPresent | AbsentKnownAddress | AddressUnknown
  contactAttempts[]  # dated log — annual attempts across 2 years; each attempt records
                     #   kind: Visit | Letter | Email | Phone | LocationEffort
                     #   Scenario 1 requires ≥1 Visit per year (¶228.2.b(1));
                     #   Scenario 3 attempts are LocationEffort entries (¶228.2.b(3))
  chargeConfMinutesYears[]  # must show 2 consecutive years entered, per ¶228.2.b(4)
  recommendedBy      # pastor + evangelism ministry chair, per ¶228.2.b(4)
  votedDate          # charge conference vote date

RemovedNamesList (¶228.2.b(10) — post-removal continuity list)
  member, removalDate, removalReason
  lastKnownAddress   # drives the forward-to-new-community-church export
  councilReviewDates[]  # church council reviews this list at least annually
  forwardedToChurch, forwardedDate (nullable)

AffiliateAssociateRoll (¶227, ¶230.5–6)         # tracked separately — doesn't touch
  member                                         # the host church's statistical count
  type               Affiliate | Associate
  homeChurch

ConstituencyRoll (¶230.3)                       # separate from Membership Record —
  name                                           # unbaptized children/youth/adults and
  address                                        # other nonmembers under pastoral care
  notes
```

Deliberately excludes clergy handling complexity — this tool assumes a lay roll. If a
church's roll includes clergy names, flag it as a data-quality issue (see
[[circuit-clergy-status]] for why: clergy are conference members, not local-church
members, and shouldn't be in this count at all).

## Workflow 1 — Roll cleanup (encodes ¶228.2.b)

**Scope: professing members only.** Every procedure in ¶228.2.b is written for
"professing member[s]" — there is no parallel removal machinery for the baptized-
membership roll in Section V, and statistical membership is the professing roll anyway
(¶215). The tool must refuse to run removal flagging on baptized-only records; if a
baptized member appears inactive, the correct disposition is "no action — remains on
baptized roll," and the tool should say so rather than leave the impression something
was skipped.

1. **Upload/paste roster** (CSV mapped to the Member fields above).
2. **Flag candidates** into one of the three ¶228.2.b scenarios:
   - **Negligent but present** (§1) — residing in community, not attending/participating
   - **Absent, known address** (§2) — residing elsewhere, not participating there either
   - **Address unknown** (§3) — pastor/membership secretary/evangelism chair can't locate them
3. **Generate the required checklist per scenario**, matching ¶228.2.b's actual mechanics —
   the contact instrument differs by scenario, and the tool must not flatten them into a
   generic "send letter → wait → vote" template:
   - **Scenario 1 (resident, negligent): the required contact is a VISIT.** ¶228.2.b(1)
     says the church council "shall visit the member and make clear" the four options —
     a letter alone does not satisfy this. Checklist item: visit made, by whom, on what
     date, options presented; a letter (Template A) may document or follow up the visit
     but can't substitute for it.
   - **Scenario 2 (absent, known address): correspondence-based.** §(2)'s annual
     transfer-encouragement directives are what Templates A/B implement.
   - **Scenario 3 (address unknown): location-effort log** (Template E) by the membership
     secretary and evangelism ministry group chairperson, per §(3).
   - Common spine for all three: attempts logged annually for **two years**; name entered
     in charge conference minutes for **two consecutive years** (¶228.2.b(4)); final
     action a **charge conference vote**, recommended by pastor + evangelism ministry
     chair, one name at a time.
   - Correct record annotation on completion: "Removed by Charge Conference Action" (+
     "Reason: Address Unknown" if scenario 3), or "Withdrawn under charges" if via ¶2720.3
   The tool never removes anyone itself — it tracks which step is next and lets the church
   mark it done.
4. **Export a removal packet**: names, scenario, dated log of every step — the paper trail
   ¶231's annual audit committee (or a DS) would ask to see.
5. **Maintain the ¶228.2.b(10) removed-names list.** After removal, the Discipline
   recommends the church keep a list of removed names, reviewed by church council at
   least annually, and **send the names and addresses of those who moved to local
   churches in their new communities** so those churches can take up pastoral
   responsibility. The tool should generate this list as a standing export. Note the
   framing: this is the Discipline's own care-continuity provision, and it points the
   pastoral obligation at the church where the person now lives — it is not, and must
   not be presented as, a re-engagement channel for the removing church.

## Guardrails: what this tool is and isn't for

State this explicitly in the app itself (an about/FAQ panel, not buried in a help doc),
not just in this plan:

- **Not the pastor's sole responsibility.** ¶228.2.b names the membership secretary and
  the evangelism ministry chairperson as co-owners of this process, not staff the pastor
  delegates to. The tool's task list should be assignable by role, and its default
  language should say "the membership secretary" or "the church" — never "you, pastor."
- **Not recruitment, not re-engagement, not a "win-back" program.** The four options in
  ¶228.2.b(1) — reaffirm and return, transfer to another UM church, transfer to another
  denomination, or request withdrawal — are given to the *member* to choose, not outcomes
  the church tries to engineer. The correspondence below is neutral and informational: it
  tells someone their name is on a roll and asks what they'd like done with it. It is not
  a pitch to come back to church. If a church wants to do actual outreach and re-
  engagement ministry, that's real and valuable — but it's a different activity, done for
  its own sake, not instrumentalized as a tactic to avoid removing a name from a list.
  **A clean audit does not, and should not be expected to, grow attendance.**
- **Never automatic, never bulk.** ¶228.2.b(4) requires "each name being considered
  individually" at the charge conference vote. No "select all, remove" action should ever
  exist in this tool.

## Sample correspondence (¶228.2.b — first-year and second-year contact)

These are drafting starting points for the tool's letter/email generator, not
Discipline-mandated wording — the Discipline doesn't prescribe exact language, only the
four options that must be offered (¶228.2.b(1)) and the two-year cadence. Tone: plain,
respectful, administrative. No guilt, no "we miss you" framing, no ask to return. Every
letter must be addressed **from the membership secretary or church council**, not
signed solely by the pastor, to reflect ¶228.2.b's shared ownership.

**Template A — Year 1 letter/email, Scenario 2 (absent, known address); for Scenario 1
it may only document or follow up the required in-person visit, never replace it**

> Subject: A question about your membership at {{church_name}}
>
> Dear {{member_name}},
>
> Our records show your name on the membership roll of {{church_name}}, and our church
> council's annual review found we haven't had contact with you in some time.
>
> As part of our regular membership records review, we're asking each member in this
> situation to let us know which of the following you'd like:
>
> 1. Reaffirm your membership and reconnect with the congregation here.
> 2. Request a transfer to another United Methodist church where you're now active.
> 3. Request a transfer to a church of another denomination.
> 4. Request that your name be withdrawn from our roll.
>
> If we don't hear from you, your name will remain on our roll and we'll follow up again
> next year before any further action is considered, per our denomination's policies
> (Book of Discipline ¶228.2.b).
>
> Please reply to {{membership_secretary_email}} or call {{church_phone}} with your
> preference, or simply to update us on how to reach you.
>
> {{membership_secretary_name}}, Membership Secretary
> {{church_name}}

**Template B — Year 2 letter/email (same scenario, second and final contact before charge conference)**

> Subject: Second notice — your membership at {{church_name}}
>
> Dear {{member_name}},
>
> Last year we reached out about your name on the membership roll of {{church_name}}. We
> haven't heard back, so we're writing once more before our charge conference considers
> the status of names on our roll this year, as our second consecutive annual notice
> under Book of Discipline ¶228.2.b.
>
> The same options are still open to you:
>
> 1. Reaffirm your membership and reconnect with the congregation here.
> 2. Request a transfer to another United Methodist church.
> 3. Request a transfer to a church of another denomination.
> 4. Request that your name be withdrawn from our roll.
>
> If we don't hear from you, your name will be presented to charge conference for
> possible removal from the roll, with the record kept so that reaffirming membership
> later is always possible.
>
> {{membership_secretary_name}}, Membership Secretary
> {{church_name}}

**Template C — Charge conference minute entry, first reading (Year 1)**

> The following name(s) are entered for the first of two required annual readings under
> Book of Discipline ¶228.2.b, having had no response to outreach from the church:
> {{member_name_list}}. No action is requested at this time; each name will be reviewed
> again at next year's charge conference.

**Template D — Charge conference minute entry, second reading and vote (Year 2)**

> The following name(s), entered for a second consecutive year under Book of Discipline
> ¶228.2.b, are recommended by the pastor and the evangelism ministry chairperson for
> removal from the roll of professing members, each name considered individually:
> {{member_name_list}}. [Record vote per name.]

**Template E — Scenario 3 (address unknown): internal log entry, not a letter**

No letter can be sent when the address is unknown. Instead, the checklist should require
a dated log of location attempts (e.g., mail returned, directory search, contact with
known family/friends, social media search) each year for two years, per ¶228.2.b(3),
before the name can proceed to Template C/D under "Reason: Address Unknown."

## Workflow 2 — Reporting reconciliation (encodes ¶231's mandated annual audit)

¶231 already *requires* this: "the church council shall appoint a committee to audit the
membership record, submitting the report annually to the charge conference." This
workflow is that committee's worksheet.

1. Same roster upload, plus start-of-year and end-of-year snapshot counts if the church
   has them (or infer from join/removal dates within the audit year).
2. Reconcile: start + received (¶230.1.c transfers-in + baptism/confirmation) − removed
   (¶230.1.d/e transfers-out, removals, deaths) = end. Show the math, flag the gap if it
   doesn't balance, and list which individual records are missing a date under ¶230.1
   that would explain it.
3. Output a plain-language summary the pastor can use for the ¶231 report to charge
   conference — again, this tool doesn't file anything with the annual conference itself.

## Build approach

- Stack: match the existing Wroot Labs low-cost pattern — Next.js + Vercel + (Supabase
  only if persistence across sessions is wanted; a v1 could be **fully client-side**,
  CSV in, CSV/PDF out, nothing stored server-side at all — cheapest to build, cheapest to
  run, and sidesteps any data-privacy question about a free tool holding a church's
  membership roll).
- **Recommendation: start client-side-only.** No accounts, no database, no infra cost
  beyond the static site. If churches want to save progress across sessions later, add
  accounts + Supabase as a v2, not v1.
- Domain: new subdomain off wrootlabs.com or its own domain (Cloudflare-registered per
  [[reference_domains-cloudflare]]) — decide when ready to deploy, not now.
- Pricing: **free**, per [[wroot-labs-pricing]]'s "free tiers ARE the marketing" rule —
  no Stripe integration needed for v1.

## Handoff notes for whoever builds this

This plan is scoped for a **routine build** — CSV parsing, rule-based flagging, static
export, no AI, no novel architecture. That's Haiku/Sonnet execution work, not a reason to
stay on a premium model once this plan is approved. The judgment-density work (scope,
Discipline sourcing, data model) is done here; building the CSV parser and the checklist
UI is pattern-following.

**Citation verification is done** (see above, pulled from `~/church-documents` 2026-08-07)
— workflow copy can quote ¶215/¶227/¶228.2.b/¶230/¶231/¶234 directly. If any workflow
copy needs a paragraph not covered above, pull it fresh via `~/church-documents/bod.py`,
never from model memory.

**Before shipping:** run the tool against a real (anonymized) roll — Covenant's own, with
Wilson's OK — to sanity-check that the flagging logic doesn't produce nonsense on messy
real-world data (blank dates, inconsistent status strings, etc. are the norm, not the
exception, per [[feedback_trendsend-blank-is-not-zero]]-style data-quality lessons).
