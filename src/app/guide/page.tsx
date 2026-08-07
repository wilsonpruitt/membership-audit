import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to run a membership audit — a step-by-step guide",
  description:
    "Who does the work, how to sort the roll, which removal path applies to whom, what the record must contain, and how to do all of it in whatever records system your church already uses.",
};

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="space-y-4 scroll-mt-8">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Cite({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="editorial-rule bg-ivory rounded-r-lg px-5 py-4 text-sm"
      style={{ color: "var(--fg-muted)" }}
    >
      {children}
    </div>
  );
}

export default function GuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-14">
      <header className="space-y-4">
        <p className="eyebrow">The guide</p>
        <h1 className="display text-5xl">How to run a membership audit</h1>
        <p className="title-italic text-2xl">
          Start to finish, with the paragraphs that govern each step.
        </p>
      </header>

      <nav className="bg-ivory rounded-lg border border-border-hair p-5">
        <p className="eyebrow mb-3">On this page</p>
        <ol className="text-sm space-y-1.5 list-decimal list-inside">
          {[
            ["who-does-this", "Who actually does this work"],
            ["get-the-roll", "Get the roll in front of you"],
            ["sort-the-rolls", "Separate the rolls you are allowed to count"],
            ["the-paths", "Sort every remaining name into a path"],
            ["two-year", "The two-year process, in detail"],
            ["after", "After a removal: the list you keep"],
            ["report", "The annual report and audit"],
            ["restoration", "Restoration"],
            ["your-system", "Doing this in whatever system you already have"],
            ["no-software", "Doing this with no software at all"],
          ].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="who-does-this" eyebrow="Step one" title="Who actually does this work">
        <div className="space-y-4 prose-body">
          <p>
            Name the people before you name the members. The <em>Discipline</em>{" "}
            distributes this work deliberately, and an audit that runs through one
            person is both slower and out of order.
          </p>
          <ul className="space-y-2 list-disc list-outside pl-5">
            <li>
              The <strong>membership secretary</strong>, named by the charge
              conference, keeps the records under the pastor&rsquo;s direction and
              reports at least annually to the church council (¶234).
            </li>
            <li>
              The <strong>church council</strong> appoints a committee to audit the
              membership record and submit its report annually to the charge
              conference (¶231). The council is also the body that visits resident
              members who have drifted (¶228.2.b(1)).
            </li>
            <li>
              The <strong>pastor and the evangelism ministry chairperson</strong>{" "}
              together make any recommendation to remove a name (¶228.2.b(4)).
            </li>
            <li>
              The <strong>charge conference</strong> takes the actual vote, one name
              at a time.
            </li>
          </ul>
          <p>
            One practical note about timing. The longest path runs two years, so a
            name entered this fall reaches a vote two charge conferences from now.
            That is an argument for starting, not for waiting.
          </p>
        </div>
      </Section>

      <Section id="get-the-roll" eyebrow="Step two" title="Get the roll in front of you">
        <div className="space-y-4 prose-body">
          <p>
            Print it, export it, or write it out. Any form works. If you plan to use
            the worksheets on this site, the only column that is genuinely required
            is a name; everything else is optional and simply lets the worksheet
            check more for you.
          </p>
          <p>
            If your system will give you more, these are the fields worth pulling,
            because they are the ones ¶230.1 says a membership record must contain:
            name, date and place of birth, address, date of baptism with officiating
            pastor and sponsors, date of confirmation or profession of faith,
            transfer in with date and sending church, transfer out with date and
            receiving church, date and reason of any removal or withdrawal, date of
            restoration, and date of death with funeral and burial details.
          </p>
          <p>
            Add whatever your system knows about recent contact — last attendance,
            last gift, last email that did not bounce. The <em>Discipline</em> does
            not require those, but they are how you will sort the list.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="/roster-template.csv"
            download
            className="btn-primary inline-block px-4 py-2 text-sm no-underline"
            style={{ color: "var(--ink)" }}
          >
            Download a blank roster template
          </a>
          <Link
            href="/cleanup"
            className="btn-secondary inline-block px-4 py-2 text-sm no-underline"
          >
            Open the cleanup worksheet
          </Link>
        </div>
      </Section>

      <Section
        id="sort-the-rolls"
        eyebrow="Step three"
        title="Separate the rolls you are allowed to count"
      >
        <div className="space-y-4 prose-body">
          <p>
            Before any question of removal, make sure the list you are auditing is
            the list that gets reported. Several kinds of people commonly sit in a
            church&rsquo;s main database who do not belong in its professing
            membership count.
          </p>
          <ul className="space-y-3 list-disc list-outside pl-5">
            <li>
              <strong>Baptized members are a separate roll.</strong> ¶215 gives two
              forms of membership, baptized and professing, and treats the professing
              roll as the statistical membership. Every removal procedure in this
              guide is written for professing members. A baptized member who never
              professed and rarely attends is not a candidate for removal; they
              remain on the baptized roll.
            </li>
            <li>
              <strong>Affiliate and associate members belong to someone else&rsquo;s
              count.</strong> ¶227 lets a person living temporarily at a distance
              enroll as an affiliate member of a nearby United Methodist church, or
              as an associate member if they come from another denomination. They get
              fellowship, pastoral care, and even office — but the paragraph is
              explicit that the person &ldquo;shall be counted and reported as a
              professing member of the home church only.&rdquo; ¶230.4 and ¶230.5
              want these on their own rolls.
            </li>
            <li>
              <strong>The constituency roll is not membership.</strong> ¶230.3
              describes a roll of people who are not members — unbaptized children,
              youth and adults not on the membership record, and others for whom the
              church has pastoral responsibility. Useful list, different list.
            </li>
            <li>
              <strong>Check where your clergy are counted.</strong> ¶602.1 places
              clergy membership in the annual conference. If appointed clergy have
              ended up inside your local professing count, that is worth resolving
              with your district superintendent before the statistical report goes
              in.
            </li>
          </ul>
        </div>
      </Section>

      <Section id="the-paths" eyebrow="Step four" title="Sort every remaining name into a path">
        <div className="space-y-4 prose-body">
          <p>
            Work the easy paths first. Each one below resolves in weeks rather than
            years, and clearing them tells you how much genuinely difficult work is
            left.
          </p>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
              They have died
            </h3>
            <p className="prose-body">
              Record the date of death, the date and place of the funeral or
              memorial, the place of burial, and the officiating pastor (¶230.1.g).
              This is a records question, not a removal question, and it needs no
              vote. Deaths that happened elsewhere and were never reported back are
              among the most common errors on an old roll.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
              They have joined another church without telling you
            </h3>
            <p className="prose-body">
              This is ¶241, &ldquo;Withdrawal Without Notice,&rdquo; and it is the
              provision most often missed. If the pastor is informed that a member
              has united with a church of another denomination or one that identifies
              as non-denominational, the pastor makes diligent inquiry. If the report
              is confirmed, the pastor presents the documentation to the church
              council, the council confirms that the member is now withdrawn, and
              &ldquo;Withdrawn&rdquo; is entered after the name. The action is
              reported to the next charge conference.
            </p>
            <Cite>
              No two-year waiting period applies here. The waiting period in
              ¶228.2.b exists to give an unreachable member time to choose among four
              options. Someone who has already joined another congregation has
              chosen.
            </Cite>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
              They ask to transfer to another United Methodist church
            </h3>
            <p className="prose-body">
              ¶239 governs, and the sequence matters more than people expect. When a
              request arrives from the other church&rsquo;s pastor or from a district
              superintendent, you send the certificate directly to that pastor, or to
              the district superintendent if the church has no pastor. The receiving
              pastor enrolls the person after public reception in a regular service of
              worship, or public announcement if circumstances demand it, and then
              notifies you. Only at that point do you remove the member from your
              roll.
            </p>
            <p className="prose-body">
              Two official forms travel with the certificate: a &ldquo;Notice of
              Transfer of Membership&rdquo; that you send to the member, and an
              &ldquo;Acknowledgment of Transfer of Membership&rdquo; that the
              receiving pastor sends back to you. If the transfer never becomes
              effective, the certificate is returned to you and the person stays on
              your roll.
            </p>
            <Cite>
              Do not remove the name when you send the certificate. A person removed
              at that point, whose transfer then falls through, belongs to no church
              at all.
            </Cite>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
              They ask to transfer to another denomination
            </h3>
            <p className="prose-body">
              ¶240. On a request from the member, or from a pastor or authorized
              official of the other denomination, the pastor issues a certificate of
              transfer with the member&rsquo;s approval. When confirmation arrives
              that the person has been received into the other congregation, the
              transfer is recorded. The official form is &ldquo;Transfer of Membership
              to Another Denomination.&rdquo; As with ¶239, the record changes after
              confirmation, not before.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
              They have moved away and you can still reach them
            </h3>
            <p className="prose-body">
              ¶236 frames this as a duty rather than an option. As soon as the pastor
              is reliably informed of a change of residence, actual or contemplated,
              it is the pastor&rsquo;s obligation to help the person become
              established in a congregation where they now live, and to send a letter
              of notification to a United Methodist pastor in that community, or to
              the district superintendent, giving the latest known address and
              requesting local pastoral oversight.
            </p>
            <p className="prose-body">
              The mirror image is ¶238. If you discover someone living in your
              community whose membership sits in a church too far away to attend, you
              have pastoral oversight responsibility toward them and should encourage
              a transfer to a church where they actually live. Running an audit well
              means doing this for other churches&rsquo; members, not only expecting
              it for your own.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
              None of the above
            </h3>
            <p className="prose-body">
              What remains — people who have not responded, have not joined anywhere
              you can confirm, and have not asked for anything — is the pile that goes
              to the two-year process below. In most churches it is considerably
              smaller than the original list.
            </p>
          </div>
        </div>
      </Section>

      <Section id="two-year" eyebrow="Step five" title="The two-year process, in detail">
        <div className="space-y-4 prose-body">
          <p>
            ¶228.2.b describes three situations. They share a two-year rhythm and a
            single ending, but the required contact is different in each, and using
            the wrong one leaves the record open to challenge.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-ivory rounded-lg border border-border-hair p-5 space-y-2">
            <h3 className="font-semibold" style={{ color: "var(--fen)" }}>
              §1 — Living in the community, not participating
            </h3>
            <p className="text-sm prose-body" style={{ color: "var(--fg-muted)" }}>
              The pastor and the membership secretary report the name to the church
              council, which is to do all in its power to re-enlist the member. The
              paragraph says the council <strong>&ldquo;shall visit the member&rdquo;</strong>{" "}
              and make clear that although their name is on one local church&rsquo;s
              roll, they are a member of The United Methodist Church as a whole. A
              letter does not satisfy this. Send one if it helps, but the visit is
              what the paragraph asks for.
            </p>
          </div>

          <div className="bg-ivory rounded-lg border border-border-hair p-5 space-y-2">
            <h3 className="font-semibold" style={{ color: "var(--fen)" }}>
              §2 — Living elsewhere at a known address, not participating there
            </h3>
            <p className="text-sm prose-body" style={{ color: "var(--fg-muted)" }}>
              The directives encouraging transfer are followed{" "}
              <strong>each year</strong> until the person joins another church or
              asks in writing to be removed. If after two years the council has not
              managed to connect them to a church where they live, the name may
              proceed. This is the situation where correspondence is the right
              instrument.
            </p>
          </div>

          <div className="bg-ivory rounded-lg border border-border-hair p-5 space-y-2">
            <h3 className="font-semibold" style={{ color: "var(--fen)" }}>
              §3 — Address no longer known
            </h3>
            <p className="text-sm prose-body" style={{ color: "var(--fg-muted)" }}>
              The membership secretary and the evangelism ministry group chairperson
              make every effort to locate the member. If they are found, §1 or §2
              applies instead. If after two years of such efforts the address is
              still unknown, the name may proceed. Keep a dated log of the attempts;
              it is the only evidence that the effort happened.
            </p>
          </div>
        </div>

        <div className="space-y-4 prose-body pt-2">
          <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
            The four options you are required to offer
          </h3>
          <p>
            In every case under §1, the member is asked to choose one of four things
            (¶228.2.b(1)). These are worth quoting almost verbatim when you write or
            visit, because the choice belongs to the member and narrowing it is not
            yours to do.
          </p>
          <ol className="space-y-2 list-decimal list-outside pl-5">
            <li>
              Reaffirm the baptismal vows and return to the community of the church
              where their name is recorded.
            </li>
            <li>Request transfer to another United Methodist church (¶239).</li>
            <li>Arrange transfer to a church of another denomination (¶240).</li>
            <li>Request withdrawal.</li>
          </ol>
        </div>

        <div className="space-y-4 prose-body pt-2">
          <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
            The vote
          </h3>
          <p>
            Under ¶228.2.b(4), a name may be removed by vote of the charge conference
            on the recommendation of the pastor and the evangelism ministry
            chairperson, with each name considered individually, and provided the name
            has been entered in the minutes of the annual charge conference for two
            consecutive years. On the membership record, enter &ldquo;Removed by
            Charge Conference Action.&rdquo; If the basis was §3, add
            &ldquo;Reason: Address Unknown.&rdquo; Retain the record so the person can
            be restored later.
          </p>
          <p>
            A separate case: ¶228.2.b(9) allows a member charged with an offense who
            wishes to forego trial to withdraw with the charge conference&rsquo;s
            permission (¶2720.3). That is noted as &ldquo;Withdrawn under
            charges&rdquo; with the date, and it is not part of routine roll cleanup.
          </p>
        </div>
      </Section>

      <Section id="after" eyebrow="Step six" title="After a removal: the list you keep">
        <div className="space-y-4 prose-body">
          <p>
            ¶228.2.b(10) is where the <em>Discipline</em> says plainly that removal
            does not end the church&rsquo;s obligation. It recommends keeping a list
            of the names removed, and asks the church council to provide for a review
            of that list at least once a year. After the review, the pastor or the
            commission on evangelism is to contact those on it, in person or
            otherwise.
          </p>
          <p>
            The last sentence is the one worth acting on: the names and addresses of
            people who have moved outside the local church&rsquo;s area should be sent
            to churches in their new communities, so those churches can visit and
            minister to them. That is a handoff of pastoral responsibility to someone
            positioned to carry it, which is a different thing from trying to win
            anyone back.
          </p>
        </div>
      </Section>

      <Section id="report" eyebrow="Step seven" title="The annual report and audit">
        <div className="space-y-4 prose-body">
          <p>
            ¶231 has two halves, and most churches do neither. The pastor reports to
            the charge conference annually the names of people received into
            membership and the names removed since the last charge conference,
            indicating how each was received or removed. Separately, the church
            council appoints a committee to audit the membership record and submit
            that report annually to the charge conference.
          </p>
          <p>
            ¶233.2 adds that the pastor reports annually to the annual conference the
            total professing membership as shown on the membership records. That is
            the number the audit is protecting. If the roll and the report disagree,
            the report is wrong.
          </p>
          <p>
            The{" "}
            <Link href="/reconcile">reconciliation worksheet</Link> checks the
            arithmetic behind that number: the count you started the year with, plus
            everyone received, minus everyone removed, should equal the count you end
            with. When it does not, the gap is nearly always a record with a missing
            date or a missing reason.
          </p>
        </div>
      </Section>

      <Section id="restoration" title="Restoration">
        <div className="space-y-4 prose-body">
          <p>
            ¶242 sets out how someone comes back, and it is worth reading before you
            start removing names, because it changes what removal means. A person
            whose name was removed by withdrawal, by charge conference action, or by
            trial court may ask to be restored. Someone recorded as withdrawn after
            joining another denomination may be restored by reaffirming the baptismal
            vows when that denomination will not transfer membership. Someone who
            withdrew at their own written request may return and become a professing
            member again on reaffirmation. Someone removed by charge conference
            action may be restored at their request on reaffirmation. Even a person
            who withdrew under charges may ask to return, and be restored on evidence
            of a renewed life, approval of the charge conference, and reaffirmation.
          </p>
          <p>
            Every one of those routes depends on the record having been kept. That is
            the practical reason the <em>Discipline</em> insists on retention, and the
            reason the next section matters more than it sounds like it should.
          </p>
        </div>
      </Section>

      <Section
        id="your-system"
        title="Doing this in whatever system you already have"
      >
        <div className="space-y-4 prose-body">
          <p>
            This site does not care which church management system you use, and it
            cannot tell you where the menus are in yours. What follows applies to all
            of them, and to a filing cabinet.
          </p>

          <div className="space-y-4 pt-1">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold" style={{ color: "var(--danger)" }}>
                Do not delete anyone
              </h3>
              <p>
                This is the one irreversible mistake available to you. Removal from
                the professing roll is an annotation — a date, a reason, and a
                retained record — not a deletion. ¶228.2.b(4) requires the record be
                kept so the person can be restored, ¶242 depends on it, and ¶233
                makes baptism, membership, marriage, and funeral records the property
                of the local church, which may not be sold and which pass to the
                Conference Commission on Archives and History if the church closes. A
                well-meant database cleanup that deletes rows destroys church
                property and forecloses restoration.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
                Map your fields to ¶230.1 before you start
              </h3>
              <p>
                Walk the ¶230.1 list and find where each item lives in your system.
                Most will map cleanly. Where something has no home — sponsors at
                baptism, the receiving church&rsquo;s address, the reason for a
                removal — pick one notes field and use it consistently, and write
                down the convention so the next membership secretary can follow it.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
                Build the review list with filters you already have
              </h3>
              <p>
                Whatever your system calls them, the useful filters are the same: no
                recorded attendance in some number of years, no recorded gift, no
                email address or a bouncing one, no phone, blank address, or a
                returned-mail flag. Any one of those is a reason to look at a record,
                not a reason to remove anyone. Sorting is a human job; the filter only
                shortens the list you read.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
                Expect to need groups or tags for the other rolls
              </h3>
              <p>
                Most systems keep one list of people. The <em>Discipline</em> expects
                four separate records: the membership record, the constituency roll
                (¶230.3), the affiliate roll (¶230.4), and the associate roll
                (¶230.5). If your system has no concept of these, a tag or group per
                roll is usually enough, as long as your reporting excludes the ones
                that should not be counted.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold" style={{ color: "var(--fen)" }}>
                Check what ¶233 requires of an electronic record
              </h3>
              <p>
                If your permanent register is electronic, ¶233.1 requires that it
                contain all the information the General Council on Finance and
                Administration requires, that any conversion from paper records was
                followed by a complete audit for accuracy, and that off-site storage
                and electronic backup are maintained. ¶233.3 adds that printout
                copies and backup media are to be kept securely off-site. If nobody
                at your church can say when the last off-site backup happened, you
                have found something the audit committee should report.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="no-software" title="Doing this with no software at all">
        <div className="space-y-4 prose-body">
          <p>
            Nothing above requires a computer. Print the professing roll. Put a mark
            beside each name for the path it belongs to: died, joined elsewhere,
            asked to transfer, moved and reachable, or none of these. Handle the
            first four as described. Write the leftover names into the charge
            conference minutes this year and next, keep a notebook of the visits and
            letters with dates, and bring them to a vote in the second year.
          </p>
          <p>
            The minutes are the record that matters anyway. The worksheets on this
            site keep the same log in a form you can hand to the next membership
            secretary, and they will refuse to do anything the paragraphs do not
            allow, but they are a convenience rather than a requirement.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/cleanup"
            className="btn-primary inline-block px-4 py-2 text-sm no-underline"
            style={{ color: "var(--ink)" }}
          >
            Open the cleanup worksheet
          </Link>
          <Link
            href="/reconcile"
            className="btn-secondary inline-block px-4 py-2 text-sm no-underline"
          >
            Open the reconciliation worksheet
          </Link>
        </div>
      </Section>
    </div>
  );
}
