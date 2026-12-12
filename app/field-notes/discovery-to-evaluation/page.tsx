import Link from "next/link";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

const title = "When does a discovery call earn an evaluation?";
const path = "/field-notes/discovery-to-evaluation";

export const metadata = completePageMetadata({
  title,
  description: "How I decide whether to propose a test, keep asking questions, or pause a deal. A field note on a fictional enterprise discovery call.",
  alternates: { canonical: path },
  openGraph: { url: path },
}, path);

export default function DiscoveryToEvaluationPage() {
  return (
    <PageMain>
      <article className="max-w-3xl py-8 sm:py-12">
        <FieldNoteBreadcrumb title={title} />
        <h1 className="editorial-title mt-6">{title}</h1>
        <div className="mt-6 max-w-2xl space-y-5 leading-7">
          <p>In our fictional Juniper Ferry call, Maya tells Eli that two engineers put planned work on hold to gather audit evidence. She offers to bring the audit lead to their next call. I’d take that meeting and keep the deal in discovery.</p>
          <p>I’d ask the audit lead to walk me through the last request. What did the engineers have to put aside? How often does that happen? If it’s worth changing now, here’s what I’d want to know before asking anyone to run a test.</p>
          <blockquote className="border-l-2 border-accent pl-4 font-medium">
            “Let’s say we can get through the next audit request without pulling those engineers off planned work. Who would look at that result, and what would it help you decide?”
          </blockquote>
          <p>Say the audit lead wants to retry one past request. Could their team pull together evidence they’d accept without calling in engineering? If the person who owns the budget agrees that result would justify a purchase discussion, I’d run the test and book time to review it together.</p>
          <p>If Maya is still figuring out who owns that decision, I’d help her bring them in first. If the team is comfortable with the occasional interruption, I’d pause.</p>
          <p>If they buy, I’d bring Maya’s original example to customer success. After the next audit request, we can ask her, “Were the engineers able to stay on their planned work this time?”</p>
          <Link href="/field-notes/sales-coaching#stage-call" className="inline-flex min-h-11 items-center rounded-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
            Coach Eli through the stage decision
          </Link>
        </div>
      </article>
    </PageMain>
  );
}
