import Link from "next/link";
import { PageMain } from "@/components/page-main";
import { completePageMetadata } from "@/lib/page-metadata";

export const metadata = completePageMetadata(
  {
    title: "Privacy",
    description: "How Kristen Aing handles messages and measures readership across her portfolio, atlases and lessons.",
  },
  "/privacy",
);

const heading = "scroll-mt-24 font-display text-2xl font-semibold text-foreground";
const link = "text-foreground underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <PageMain>
      <article className="max-w-2xl space-y-9 py-12 text-base leading-7 text-muted sm:py-16">
        <header className="space-y-3">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Privacy</h1>
          <p>I’m Kristen Aing. Here’s what happens when you write to me or visit one of my sites.</p>
          <p className="text-sm">Updated December 15, 2026</p>
        </header>

        <section aria-labelledby="messages" className="space-y-3">
          <h2 id="messages" className={heading}>When you write to me</h2>
          <p>
            I use your name, email and message to respond to your inquiry, including requests for my résumé or work examples.
            Resend delivers your message to my inbox and sends a confirmation to you. The forms also use spam and rate-limit checks.
            Your message and email address stay out of the readership reports below.
          </p>
          <p>
            To ask about a message you sent, correct it or request its deletion, reply to our correspondence
            or use my <Link href="/contact" className={link}>contact form</Link>.
          </p>
        </section>

        <section aria-labelledby="readership" className="space-y-3">
          <h2 id="readership" className={heading}>What I measure</h2>
          <p>
            I use Vercel Web Analytics to see which pages and features people use. Its reports can include the page visited,
            referring site, approximate location and device type. Vercel uses a visitor identifier that resets daily
            and doesn’t use analytics cookies. <a href="https://vercel.com/docs/analytics/privacy-policy" className={link}>How Vercel measures visits</a>.
          </p>
          <dl className="space-y-4">
            <div>
              <dt id="portfolio" className="scroll-mt-24 font-semibold text-foreground">Portfolio</dt>
              <dd>kristenaing.com and byjoyaing.com share one portfolio. On reviewed published pages, I count visits and whether the page is visible for 30 or 60 seconds. On Experience, I count which public stories and case studies readers open. I also count clicks to my public LinkedIn and GitHub profiles, openings of the sales coaching notes, and accepted contact requests. These events contain only the public page and, where applicable, a short public example or profile label. The discovery notebook measures visits and visible time only; its entries and exercise responses are not included. Private work, unlisted pages, labs and connection pages stay outside portfolio readership tracking.</dd>
            </div>
            <div>
              <dt id="stack-atlas" className="scroll-mt-24 font-semibold text-foreground">Stack Atlas</dt>
              <dd>I count pageviews, visible time, search activity and clicks on cited sources. On the checkout release guide, I count when the walkthrough reaches the middle half of the screen and when it has been there for 30 seconds in total. The timer pauses when you scroll away or hide the tab.</dd>
            </div>
            <div>
              <dt id="secret-scanning-atlas" className="scroll-mt-24 font-semibold text-foreground">Secret Scanning Atlas</dt>
              <dd>I count pageviews and 30 or 60 seconds of visible reading time. Opening the route planner from the connector catalog records the source page. On the Stripe detector page, clicking the marked link to Stripe’s rotation instructions also records only the source page.</dd>
            </div>
            <div>
              <dt id="daily-secrets" className="scroll-mt-24 font-semibold text-foreground">Daily Secrets</dt>
              <dd>I count lesson steps viewed, parts finished and guide links opened to see where readers continue or stop.</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="choices" className="space-y-3">
          <h2 id="choices" className={heading}>Your portfolio analytics preference</h2>
          <p>
            You can <Link href="/?dontcountme=1" prefetch={false} className={link}>exclude this browser from portfolio analytics</Link>
            {" "}or <Link href="/?dontcountme=0" prefetch={false} className={link}>turn counting back on</Link>.
            This controls Vercel Web Analytics in this browser on the portfolio. It applies to both portfolio addresses.
            The atlases and Daily Secrets have separate analytics.
          </p>
        </section>
      </article>
    </PageMain>
  );
}
