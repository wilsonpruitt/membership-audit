import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-12">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">
          A free membership audit tool for United Methodist churches
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
          The Book of Discipline already requires an annual membership audit
          (¶231). This tool is that audit&apos;s worksheet — it helps a church correctly
          clean up its roll and reconcile its numbers before they reach the annual
          conference. It doesn&apos;t file anything for you, and it doesn&apos;t store your
          roster anywhere but your own browser.
        </p>
      </div>

      <div className="rounded-lg border-2 border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-5 space-y-2">
        <h2 className="font-semibold text-amber-900 dark:text-amber-200">
          What this tool is — and isn&apos;t
        </h2>
        <ul className="text-sm text-amber-900 dark:text-amber-200 space-y-1.5 list-disc list-inside">
          <li>
            <strong>Not the pastor&apos;s job alone.</strong> ¶228.2.b names the membership
            secretary and the evangelism ministry chairperson as co-owners of this
            process. Use it as a church council/committee tool, not a solo pastoral task.
          </li>
          <li>
            <strong>Not recruitment. Not re-engagement. Not a &ldquo;win-back&rdquo; program.</strong>{" "}
            The four options the Discipline offers a flagged member are theirs to
            choose — reaffirm, transfer to another UM church, transfer elsewhere, or
            withdraw. This tool sends neutral, informational correspondence. It is not a
            pitch to come back to church.
          </li>
          <li>
            <strong>A clean audit does not grow attendance,</strong> and shouldn&apos;t be
            expected to. If a church wants to do real outreach and re-engagement
            ministry, that&apos;s valuable — but it&apos;s a separate activity, not a
            byproduct of this one.
          </li>
          <li>
            <strong>Never automatic, never bulk.</strong> ¶228.2.b(4) requires each name
            to be considered individually at the charge conference vote. This tool never
            removes anyone on its own.
          </li>
        </ul>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Link
          href="/cleanup"
          className="block rounded-lg border border-neutral-300 dark:border-neutral-700 p-5 hover:border-neutral-500 dark:hover:border-neutral-400 transition-colors"
        >
          <h2 className="font-semibold mb-1">Roll cleanup</h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Walks through removing professing members correctly per ¶228.2.b — the right
            contact method for each scenario, the two-year timeline, sample
            correspondence, and a paper trail.
          </p>
        </Link>
        <Link
          href="/reconcile"
          className="block rounded-lg border border-neutral-300 dark:border-neutral-700 p-5 hover:border-neutral-500 dark:hover:border-neutral-400 transition-colors"
        >
          <h2 className="font-semibold mb-1">Reporting reconciliation</h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Checks that start + received − removed = end for the audit year, and flags
            which records are missing a date that would explain a gap.
          </p>
        </Link>
      </div>

      <p className="text-xs text-neutral-400 max-w-2xl">
        Discipline citations in this tool (¶215, ¶227, ¶228.2.b, ¶230, ¶231, ¶234) were
        verified directly against the 2020/2024 Book of Discipline. Always confirm against
        your conference&apos;s official copy before relying on them for a charge
        conference action.
      </p>
    </div>
  );
}
