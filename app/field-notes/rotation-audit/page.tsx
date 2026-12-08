import type { Metadata } from "next";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

const title = "What a rotation-guide audit taught me about evidence";
const path = "/field-notes/rotation-audit";

export const metadata: Metadata = completePageMetadata(
  {
    title,
    description: "What a Detector Coverage Atlas audit taught me about matching remediation guidance to the right credential and action.",
    alternates: { canonical: path },
    openGraph: { url: path },
  },
  path,
);

export default function RotationAuditPage() {
  return (
    <PageMain>
      <article className="max-w-3xl py-8 sm:py-12">
        <FieldNoteBreadcrumb title={title} />
        <h1 className="editorial-title mt-6">{title}</h1>
        <div className="mt-6 max-w-2xl space-y-5 break-words leading-7">
          <p>A guide can be accurate and still be the wrong guide for the credential in front of you. That’s the lesson I took from the Detector Coverage Atlas rotation and revocation audit. The project began with a practical question I’d want answered before relying on a remediation reference. If a row says guidance is available, what can I actually do with it?</p>
          <p>The Azure example made that question concrete. The tutorial covered storage account access keys. The catalog also had a detector entry for Microsoft Entra. Both sit under the Azure name, but the storage tutorial’s scope gave us no basis to count it for Entra application credentials. The Atlas audit kept the storage association and preserved the exclusion for Entra. If I were looking at the Entra entry, I’d want to see the gap plainly so I could go find the right guidance. <a className="font-medium text-accent underline underline-offset-4" href="https://github.com/trufflesecurity/how-to-rotate/blob/09a721704e77740f231b6bd4b909ab1970f94b98/content/docs/tutorials/azure.md">Pinned Azure Storage tutorial</a></p>
          <p>That distinction changed how I think about coverage. A link can be reachable, the publisher can be credible, and the instructions can make sense within their own scope. The next question is whether they apply to this credential and the action the reader needs. Rotation and revocation are different questions for someone trying to plan the work. If the available reference answers only one of them, I want the guide to make that visible.</p>
          <p>The audit put some scale around the problem. In the pinned catalog, 191 of 894 active detector entries had an actionable provider reference or an accepted tutorial mapping under the Atlas criteria. The audit counted detector entries and deduplicated overlap between sources. An independent recount reproduced the result. I’d use that figure to explain the snapshot and the method. If I were evaluating a product or planning remediation, I’d still start with the credential types that matter in my environment. A catalog-wide percentage can hide exactly the gap I care about.</p>
          <p>The distinction I’d carry into a guide is simple. Make it easy to tell when there’s a documented action for this credential, when a source gives useful context with a narrower scope, and when the evidence leaves the reader with a question. That last state is useful. It tells me where I need to spend time before I can make a decision. It also gives someone reviewing the guide a specific gap to investigate.</p>
          <p>There’s a similar distinction in how I talk about verification. The project record separates the catalog recount from browser checks on the release candidate. The count I can cite comes from the pinned audit and the tested candidate. I don’t have a signed-in production read of the rendered counts. That’s enough to discuss the method and what the team learned while keeping the production observation open.</p>
          <p>If I were reviewing a remediation guide tomorrow, I’d pick one credential my team actually uses and follow its reference back to the publisher. I’d write down the exact credential and action the source covers, then mark anything I’d still need to confirm with the issuer or the owner of the workflow. That small check would give me a better question to bring to a technical evaluation. It would also make it easier to explain what I’m relying on when someone asks how we know.</p>
          <p>Which evidence label would help you decide what to trust, and what would you still want to see?</p>
        </div>
      </article>
    </PageMain>
  );
}
