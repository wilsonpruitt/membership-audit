import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-16">
      <header className="space-y-5">
        <p className="eyebrow">A free guide and worksheet</p>
        <h1 className="display text-5xl">The membership audit</h1>
        <p className="title-italic text-2xl">
          Your church is already required to do one every year.
        </p>
        <p className="prose-body text-lg" style={{ color: "var(--fg-muted)" }}>
          This site explains how, in plain terms, with the paragraph citations to
          back it up. You can read the whole thing and never touch the worksheets.
        </p>
      </header>

      <section className="space-y-5 prose-body">
        <p>
          Most United Methodist churches carry names on the professing membership
          roll that no one has seen in years. People move away. People join a church
          down the road and never think to tell the old one. People die, and the
          funeral happens somewhere else, and the record is never updated. The
          number the church reports each year drifts further from the congregation
          that actually gathers.
        </p>
        <p>
          Almost every church knows this. Far fewer do anything about it, and the
          reason is usually not laziness. Removing a name feels like erasing a
          person, or like conceding something about the church&rsquo;s decline. It
          seems to require a hard conversation nobody wants to start. So the roll
          sits, and the audit that <em>Discipline</em> ¶231 requires every year
          quietly does not happen.
        </p>
        <p>
          Two things are worth knowing before you begin, and both of them make the
          work smaller than it looks.
        </p>
      </section>

      <section className="space-y-5">
        <h2 className="display text-3xl">
          First: removal is annotation, not erasure
        </h2>
        <div className="space-y-4 prose-body">
          <p>
            When a name comes off the professing roll by charge conference action,
            the record stays. ¶228.2.b(4) says so directly: &ldquo;The record shall
            be retained in order that upon reaffirmation of the baptismal covenant
            the person may be restored as a member.&rdquo; ¶242 lays out the ways
            someone can come back, including after withdrawal, after charge
            conference action, and even after a trial court.
          </p>
          <p>
            The church is also told to keep caring. ¶228.2.b(10) recommends keeping
            a list of the names removed, reviewing it at least annually, and sending
            the names and addresses of those who moved to churches in their new
            communities so those churches can take up the pastoral responsibility.
            The point of the exercise is that the record tells the truth, and that
            people are handed to someone who can actually reach them.
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="display text-3xl">
          Second: most names never reach the two-year process
        </h2>
        <div className="space-y-4 prose-body">
          <p>
            When people picture a membership audit, they picture ¶228.2.b: two years
            of documented contact, the name entered in the charge conference minutes
            two years running, then a vote taken one name at a time. That process is
            real, and it is genuinely slow.
          </p>
          <p>
            It is also the last resort. The <em>Discipline</em> gives faster and more
            appropriate paths for most of the situations a stale roll actually
            contains, and a church that sorts its list first usually finds the
            two-year pile is much smaller than it feared.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse mt-2">
            <thead>
              <tr className="border-b border-border-strong text-left">
                <th className="py-2 pr-4 font-semibold align-bottom" style={{ color: "var(--fen)" }}>
                  If the person…
                </th>
                <th className="py-2 pr-4 font-semibold align-bottom" style={{ color: "var(--fen)" }}>
                  The path
                </th>
                <th className="py-2 font-semibold align-bottom" style={{ color: "var(--fen)" }}>
                  How long
                </th>
              </tr>
            </thead>
            <tbody style={{ color: "var(--fg-muted)" }}>
              <tr className="border-b border-border-hair align-top">
                <td className="py-3 pr-4">Has died</td>
                <td className="py-3 pr-4">Record the death (¶230.1.g)</td>
                <td className="py-3">Immediate</td>
              </tr>
              <tr className="border-b border-border-hair align-top">
                <td className="py-3 pr-4">Has joined another church without telling you</td>
                <td className="py-3 pr-4">Withdrawal without notice (¶241)</td>
                <td className="py-3">Weeks</td>
              </tr>
              <tr className="border-b border-border-hair align-top">
                <td className="py-3 pr-4">Asks to transfer to another UM church</td>
                <td className="py-3 pr-4">Certificate of transfer (¶239)</td>
                <td className="py-3">Weeks</td>
              </tr>
              <tr className="border-b border-border-hair align-top">
                <td className="py-3 pr-4">Asks to transfer to another denomination</td>
                <td className="py-3 pr-4">Certificate of transfer (¶240)</td>
                <td className="py-3">Weeks</td>
              </tr>
              <tr className="border-b border-border-hair align-top">
                <td className="py-3 pr-4">Has moved away and is reachable</td>
                <td className="py-3 pr-4">Notify a church where they now live (¶236)</td>
                <td className="py-3">Immediate</td>
              </tr>
              <tr className="align-top">
                <td className="py-3 pr-4">None of the above, and does not respond</td>
                <td className="py-3 pr-4">Charge conference action (¶228.2.b)</td>
                <td className="py-3">Two years</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="prose-body">
          ¶241 is the one most often missed. If you are informed that a member has
          united with another congregation, the pastor makes diligent inquiry, and
          if it is confirmed, presents the documentation to the church council. The
          council confirms, &ldquo;Withdrawn&rdquo; is entered beside the name, and
          the action is reported to the next charge conference. There is no two-year
          waiting period, because there is nothing to wait for.
        </p>

        <p className="prose-body">
          <Link href="/guide">
            The guide walks through each path in order, with what to do and what to
            record.
          </Link>
        </p>
      </section>

      <section
        className="editorial-rule bg-ivory rounded-lg p-6 space-y-4"
        style={{ borderTop: "1px solid var(--border)", borderRight: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
      >
        <h2 className="display text-2xl">What an audit is not</h2>
        <div className="space-y-3 text-sm prose-body" style={{ color: "var(--fg-muted)" }}>
          <p>
            <strong style={{ color: "var(--fen)" }}>It is not the pastor&rsquo;s job alone.</strong>{" "}
            ¶228.2.b has the pastor and the membership secretary reporting to the
            church council, and the recommendation to remove coming jointly from the
            pastor and the evangelism ministry chairperson. ¶231 has the council
            appointing an audit committee. ¶234 gives the membership secretary the
            standing responsibility for the records. This is committee work with the
            pastor in it, not a task delegated to the pastor.
          </p>
          <p>
            <strong style={{ color: "var(--fen)" }}>It is not recruitment.</strong>{" "}
            The four options ¶228.2.b(1) puts to a member are theirs to choose:
            reaffirm, transfer to another United Methodist church, transfer to
            another denomination, or withdraw. Three of the four end with the person
            somewhere other than your pews, and the <em>Discipline</em> treats those
            as good outcomes. Correspondence that reads as a pitch to come back
            misrepresents the choice being offered.
          </p>
          <p>
            <strong style={{ color: "var(--fen)" }}>
              It will not grow your attendance.
            </strong>{" "}
            A membership audit does not bring people back to church. It makes the
            record honest. Re-engagement ministry is real work worth doing, but it
            is a different activity with different methods, and pinning it to the
            audit tends to corrupt both.
          </p>
          <p>
            <strong style={{ color: "var(--fen)" }}>It is never done in bulk.</strong>{" "}
            ¶228.2.b(4) requires each name to be considered individually at the
            charge conference vote. There is no version of this that ends with a
            single motion clearing eighty names.
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="display text-3xl">Where to start</h2>
        <div className="space-y-4 prose-body">
          <p>
            You do not need this site to run an audit, and you do not need a
            spreadsheet. Print the roll, sort it into the categories above, and work
            the piles. The two worksheets here only save you from keeping the log by
            hand.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <Link
            href="/guide"
            className="block bg-ivory rounded-lg border border-border-hair p-5 no-underline hover:border-border-strong transition-colors"
          >
            <h3 className="font-semibold mb-1" style={{ color: "var(--fen)" }}>
              The guide
            </h3>
            <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
              The whole process, path by path, including what to do in whatever
              records system you already use.
            </p>
          </Link>
          <Link
            href="/cleanup"
            className="block bg-ivory rounded-lg border border-border-hair p-5 no-underline hover:border-border-strong transition-colors"
          >
            <h3 className="font-semibold mb-1" style={{ color: "var(--fen)" }}>
              Roll cleanup
            </h3>
            <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
              Tracks the ¶228.2.b two-year checklist for the names that need it, and
              drafts the correspondence.
            </p>
          </Link>
          <Link
            href="/reconcile"
            className="block bg-ivory rounded-lg border border-border-hair p-5 no-underline hover:border-border-strong transition-colors"
          >
            <h3 className="font-semibold mb-1" style={{ color: "var(--fen)" }}>
              Reconciliation
            </h3>
            <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
              Checks that your year&rsquo;s arithmetic works before the numbers go
              anywhere.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
