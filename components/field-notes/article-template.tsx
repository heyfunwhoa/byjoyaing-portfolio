import Link from "next/link";
import { FieldNoteBreadcrumb } from "@/components/collection-breadcrumb";
import { SourceAndEvidencePanel } from "@/components/editorial/source-and-evidence-panel";
import { FieldNoteNextStep } from "@/components/field-notes/next-step";
import { ReadingProgress } from "@/components/field-notes/reading-progress";
import { PageMain } from "@/components/page-main";
import type {
  ArticleCard,
  ArticleSection,
  CardsSection,
  CtaSection,
  Divider,
  FieldNoteArticle,
  ListSection,
} from "@/lib/field-notes/articles";

/**
 * One renderer for every Field Notes article in content/field-notes/articles.
 * The editor chooses words, anchors and a few layout options; markup, tokens and
 * accessibility patterns stay here so every article reads the same way.
 */

const jumpLink = "inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4";
const muted = "mt-3 max-w-2xl text-sm leading-7 text-muted";

const sectionClass: Record<Divider, string> = {
  none: "scroll-mt-24 py-10",
  top: "scroll-mt-24 border-t border-border py-10",
  bottom: "scroll-mt-24 border-b border-border py-10",
};

const cardGrid = {
  card: { "2": "mt-6 grid gap-5 md:grid-cols-2", "3": "mt-6 grid gap-5 md:grid-cols-3" },
  compact: { "2": "mt-5 grid gap-4 md:grid-cols-2", "3": "mt-5 grid gap-4 md:grid-cols-3" },
} as const;

const listGrid = {
  "2": "mt-5 grid max-w-3xl gap-3 text-sm leading-6 sm:grid-cols-2",
  "3": "mt-5 grid max-w-3xl gap-3 text-sm leading-6 sm:grid-cols-3",
} as const;

function SectionHeading({ section, kicker }: { section: ArticleSection; kicker?: string }) {
  const id = `${section.anchor}-title`;
  return kicker ? (
    <>
      <p className="text-sm font-medium text-accent">{kicker}</p>
      <h2 id={id} className="mt-1 font-display text-2xl">{section.heading}</h2>
    </>
  ) : (
    <h2 id={id} className="font-display text-2xl">{section.heading}</h2>
  );
}

function Card({ card, kicker, numbered, wide }: { card: ArticleCard; kicker: string; numbered: boolean; wide: boolean }) {
  const titleClass = kicker ? (numbered ? "mt-1 font-display text-xl" : "mt-2 font-display text-xl") : "font-display text-xl";
  return (
    <li
      id={card.anchor || undefined}
      className={`scroll-mt-24 rounded-2xl border border-border bg-card p-6${wide ? " md:col-span-2" : ""}`}
    >
      {kicker ? <p className="text-xs font-medium text-muted">{kicker}</p> : null}
      <h3 className={titleClass}>{card.title}</h3>
      {card.body ? <p className="mt-3 text-sm leading-6">{card.body}</p> : null}
      {card.leadText ? (
        <p className="mt-3 text-sm leading-6">
          <strong>{card.leadLabel}:</strong> {card.leadText}
        </p>
      ) : null}
      {card.bullets.length ? (
        <ul className={`${card.leadText ? "mt-3" : "mt-4"} list-disc space-y-2 pl-5 text-sm leading-6 text-muted`}>
          {card.bullets.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : null}
      {card.details.length ? (
        <dl className={card.bullets.length ? "mt-4 grid gap-2 border-t border-border pt-4 text-sm leading-6" : "mt-4 grid gap-3 text-sm leading-6"}>
          {card.details.map((item) => (
            <div key={item.term}>
              <dt className="font-semibold">{item.term}</dt>
              <dd className="text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {card.footer.map((item, index) => (
        <p key={item.label} className={index === 0 ? "mt-4 border-t border-border pt-4 text-sm leading-6" : "mt-3 text-sm leading-6"}>
          <strong>{item.label}:</strong> {item.text}
        </p>
      ))}
    </li>
  );
}

function CompactCard({ card }: { card: ArticleCard }) {
  return (
    <li id={card.anchor || undefined} className="scroll-mt-24 rounded-xl border border-border bg-card p-5 text-sm leading-6">
      <h3 className="font-semibold">{card.title}</h3>
      {card.body ? <p className="mt-2">{card.body}</p> : null}
    </li>
  );
}

function Cards({ section }: { section: CardsSection }) {
  return (
    <section id={section.anchor} aria-labelledby={`${section.anchor}-title`} className={sectionClass[section.divider]}>
      <SectionHeading section={section} kicker={section.kicker} />
      {section.intro ? <p className={muted}>{section.intro}</p> : null}
      <ol className={cardGrid[section.style][section.columns]}>
        {section.cards.map((card, index) =>
          section.style === "compact" ? (
            <CompactCard key={card.title} card={card} />
          ) : (
            <Card
              key={card.title}
              card={card}
              kicker={card.kicker || (section.numberLabel ? `${section.numberLabel} ${index + 1}` : "")}
              numbered={!card.kicker && !!section.numberLabel}
              wide={section.featureFirst && index === 0}
            />
          ),
        )}
      </ol>
      {section.noteText ? (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
          {section.noteLabel ? <><strong>{section.noteLabel}:</strong> </> : null}
          {section.noteText}
        </p>
      ) : null}
    </section>
  );
}

function List({ section }: { section: ListSection }) {
  return (
    <section id={section.anchor} aria-labelledby={`${section.anchor}-title`} className={sectionClass[section.divider]}>
      <SectionHeading section={section} />
      {section.intro ? <p className={muted}>{section.intro}</p> : null}
      <ul className={listGrid[section.columns]}>
        {section.items.map((item) => (
          <li key={item.text} className="rounded-xl border border-border bg-card p-4">
            {item.label ? <><strong>{item.label}:</strong> </> : null}
            {item.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Cta({ section }: { section: CtaSection }) {
  return (
    <section id={section.anchor} aria-labelledby={`${section.anchor}-title`} className={sectionClass[section.divider]}>
      <SectionHeading section={section} />
      {section.body ? <p className={muted}>{section.body}</p> : null}
      <Link
        href={section.href}
        className="mt-5 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground"
      >
        {section.linkLabel}
      </Link>
    </section>
  );
}

export function FieldNoteArticleTemplate({ article }: { article: FieldNoteArticle }) {
  return (
    <PageMain>
      <ReadingProgress />
      <header className="border-b border-border py-14">
        <FieldNoteBreadcrumb title={article.title} />
        <p className="editorial-eyebrow mt-8 text-muted">{article.eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">{article.headline}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{article.standfirst}</p>
        {article.headerNotes.map((note) => (
          <p key={note.label} className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            <strong>{note.label}:</strong> {note.text}
            {note.href ? (
              <>
                {" "}
                <Link href={note.href} className="font-semibold text-accent underline underline-offset-4">
                  {note.linkLabel}
                </Link>
                .
              </>
            ) : null}
          </p>
        ))}
        {article.jumpLinks.length === 1 ? (
          <a href={`#${article.jumpLinks[0].target}`} className={`mt-3 ${jumpLink}`}>
            {article.jumpLinks[0].label}
          </a>
        ) : article.jumpLinks.length > 1 ? (
          <div className="mt-3 flex flex-wrap gap-x-6">
            {article.jumpLinks.map((link) => (
              <a key={link.target} href={`#${link.target}`} className={jumpLink}>
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      {article.sections.map((section) =>
        section.kind === "cards" ? (
          <Cards key={section.anchor} section={section} />
        ) : section.kind === "list" ? (
          <List key={section.anchor} section={section} />
        ) : (
          <Cta key={section.anchor} section={section} />
        ),
      )}

      <SourceAndEvidencePanel status={article.evidenceStatus} limitations={article.limitations} />
      <FieldNoteNextStep href={article.nextStepHref}>{article.nextStepLabel}</FieldNoteNextStep>
    </PageMain>
  );
}
