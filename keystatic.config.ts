import { collection, config, fields, singleton } from "@keystatic/core";
import { noteStatuses, noteTopics } from "./lib/field-notes/notes";
import { automotiveTopics } from "./lib/workshop/topics";

const storage =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github"
    ? {
        kind: "github" as const,
        repo: { owner: "heyfunwhoa", name: "byjoyaing-portfolio" },
        branchPrefix: "cms/",
      }
    : { kind: "local" as const };

const text = (label: string, multiline = false) =>
  fields.text({ label, multiline, validation: { isRequired: true } });

const slug = (label: string) =>
  fields.text({
    label,
    validation: {
      isRequired: true,
      pattern: {
        regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        message: "Use a lowercase slug",
      },
    },
  });

function governanceFields() {
  return {
    owner: text("Owner"),
    reviewer: text("Reviewer / pending review"),
    contentVersion: fields.integer({
      label: "Content version",
      validation: { isRequired: true, min: 1 },
    }),
    lastReviewed: fields.date({
      label: "Last reviewed (blank until reviewed)",
    }),
    reviewDue: fields.date({
      label: "Review due",
      validation: { isRequired: true },
    }),
    classification: fields.select({
      label: "Classification",
      options: [
        { label: "Public", value: "public" },
        { label: "Synthetic", value: "synthetic" },
      ],
      defaultValue: "public",
    }),
    publicationStatus: fields.select({
      label: "Editorial status (not deployment approval)",
      options: ["draft", "review", "pilot", "published", "retired"].map(
        (value) => ({ label: value, value }),
      ),
      defaultValue: "pilot",
    }),
  };
}

function lessonSingleton(
  id: string,
  label: string,
  defaultTrack:
    | "Foundations"
    | "Prompting"
    | "Responsible AI"
    | "GTM"
    | "Builder",
) {
  return singleton({
    label,
    path: `content/academy/lessons/${id}`,
    format: "json",
    schema: {
      id: fields.select({
        label: "Stable lesson ID (fixed)",
        options: [{ label: id, value: id }],
        defaultValue: id,
      }),
      title: text("Title"),
      track: fields.select({
        label: "Track",
        options: [
          "Foundations",
          "Prompting",
          "Responsible AI",
          "GTM",
          "Builder",
        ].map((value) => ({ label: value, value })),
        defaultValue: defaultTrack,
      }),
      minutes: fields.integer({
        label: "Minutes",
        validation: { isRequired: true, min: 1 },
      }),
      level: fields.select({
        label: "Level",
        options: [
          { label: "Beginner", value: "Beginner" },
          { label: "Intermediate", value: "Intermediate" },
        ],
        defaultValue: "Beginner",
      }),
      summary: text("Summary", true),
      analogy: text("Analogy", true),
      takeaways: fields.array(text("Takeaway", true), {
        label: "Takeaways",
        itemLabel: (props) => props.value,
        validation: { length: { min: 1 } },
      }),
      exercise: text("Exercise", true),
      sources: fields.array(
        fields.object({
          label: text("Source label"),
          url: fields.url({
            label: "Source URL",
            validation: { isRequired: true },
          }),
        }),
        {
          label: "Sources",
          itemLabel: (props) => props.fields.label.value,
          validation: { length: { min: 1 } },
        },
      ),
      ...governanceFields(),
    },
  });
}

// Singletons fix file identity: no create/delete/rename for these records.
// The Work collection keeps one file per existing story id. The reader rejects any other id.
// Case-study summaries are one file per existing directory slug. The reader rejects any other slug.
export default config({
  storage,
  ui: { brand: { name: "joy. · content editor" } },
  collections: {
    workNarratives: collection({
      label: "Work narratives",
      slugField: "title",
      path: "content/work/stories/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true } },
          slug: {
            label: "Stable story id",
            description:
              "Leave the existing id. The site accepts only enterprise-selling, team-enablement, and competitive-evidence.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: "Use the existing story id",
              },
            },
          },
        }),
        scope: text("Scope", true),
        collaboration: text("Collaboration", true),
        decision: text("Key decisions and actions", true),
        context: text("Business and customer context", true),
        challenge: text("Sales challenge", true),
        contribution: text("Contribution", true),
        execution: text("Execution", true),
        evidence: text("Evidence and limitations", true),
        takeaway: text("Takeaway", true),
        ...governanceFields(),
      },
    }),
    fieldNotes: collection({
      label: "Field Notes",
      slugField: "title",
      path: "content/field-notes/guides/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true } },
          slug: {
            label: "Stable guide id",
            description:
              "Leave the existing id. The site accepts only enterprise-deal and multithreading.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: "Use the existing guide id",
              },
            },
          },
        }),
        headline: text("Headline"),
        eyebrow: text("Eyebrow"),
        standfirst: text("Standfirst", true),
        metaDescription: text("Meta description", true),
        limitations: text("Evidence limitations", true),
        sections: fields.array(
          fields.object({
            key: slug("Section key"),
            kicker: fields.text({ label: "Kicker" }),
            heading: fields.text({ label: "Heading" }),
            body: fields.text({ label: "Body", multiline: true }),
            note: fields.text({ label: "Note", multiline: true }),
          }),
          {
            label: "Sections",
            itemLabel: (props) => props.fields.key.value || "Section",
          },
        ),
        links: fields.array(
          fields.object({
            key: slug("Link key"),
            label: text("Link label"),
            href: fields.text({
              label: "Existing path",
              description:
                "Leave the current path. A new destination fails the build.",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Links",
            itemLabel: (props) => props.fields.label.value || "Link",
            validation: { length: { min: 5, max: 5 } },
          },
        ),
        ...governanceFields(),
      },
    }),
    fieldNoteNotes: collection({
      label: "Field Notes: short notes",
      slugField: "title",
      path: "content/field-notes/notes/*",
      format: { data: "json" },
      columns: ["title", "date", "status"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { isRequired: true } },
          slug: {
            label: "Page address (/field-notes/…)",
            description: "Filled in from the title. Set once: changing it later breaks links people have shared.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: "Use lowercase words joined by dashes",
              },
            },
          },
        }),
        date: fields.date({
          label: "Date",
          description: "The site shows the month and year. The newest date gets the big spot.",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        topic: fields.select({
          label: "Topic",
          options: noteTopics.map((value) => ({ label: value, value })),
          defaultValue: "Selling",
        }),
        summary: fields.text({
          label: "One line",
          description: "Shown on the Field Notes page and in search results.",
          multiline: true,
          validation: { isRequired: true },
        }),
        body: fields.text({
          label: "Your note",
          description:
            "What happened, what you think it means, and what you’d do about it. Leave an empty line between paragraphs. No customer names.",
          multiline: true,
          validation: { isRequired: true },
        }),
        status: fields.select({
          label: "Status",
          description: "A draft is saved but gets no page. Published goes live after the pull request is merged.",
          options: noteStatuses.map((value) => ({ label: value, value })),
          defaultValue: "draft",
        }),
      },
    }),
    fieldNoteArticles: collection({
      label: "Field Notes articles",
      slugField: "title",
      path: "content/field-notes/articles/*",
      format: { data: "json" },
      columns: ["title", "publicationStatus"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Shown in the breadcrumb, browser tab and search results.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Page address (/field-notes/…)",
            description:
              "Set once. Changing it later breaks links that were shared. It cannot match a hand-built page such as enterprise-deal.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: "Use lowercase words joined by dashes",
              },
            },
          },
        }),
        metaDescription: text("Search description (one or two sentences)", true),
        eyebrow: text("Eyebrow, e.g. Field practice · Methodology · Short read"),
        headline: text("Headline"),
        standfirst: text("Opening paragraph", true),
        headerNotes: fields.array(
          fields.object({
            label: text("Label, e.g. Use this when"),
            text: text("Text", true),
            linkLabel: fields.text({ label: "Link text (optional)" }),
            href: fields.text({
              label: "Link path (optional)",
              description: "A page on this site, starting with /, e.g. /experience#enterprise-sales",
            }),
          }),
          {
            label: "Notes under the opening paragraph",
            itemLabel: (props) => props.fields.label.value || "Note",
          },
        ),
        jumpLinks: fields.array(
          fields.object({
            label: text("Link text"),
            target: slug("Section anchor to jump to"),
          }),
          {
            label: "Jump links in the header",
            itemLabel: (props) => props.fields.label.value || "Jump link",
          },
        ),
        sections: fields.blocks(
          {
            cards: {
              label: "Cards",
              itemLabel: (props) => props.fields.heading.value || "Cards",
              schema: fields.object({
                anchor: slug("Section anchor (used in #links)"),
                divider: fields.select({
                  label: "Divider line",
                  options: [
                    { label: "None", value: "none" },
                    { label: "Above", value: "top" },
                    { label: "Below", value: "bottom" },
                  ],
                  defaultValue: "none",
                }),
                kicker: fields.text({ label: "Small label above the heading (optional)" }),
                heading: text("Heading"),
                intro: fields.text({ label: "Introduction (optional)", multiline: true }),
                columns: fields.select({
                  label: "Columns on wide screens",
                  options: [
                    { label: "Two", value: "2" },
                    { label: "Three", value: "3" },
                  ],
                  defaultValue: "2",
                }),
                style: fields.select({
                  label: "Card style",
                  options: [
                    { label: "Full card", value: "card" },
                    { label: "Compact (title and paragraph)", value: "compact" },
                  ],
                  defaultValue: "card",
                }),
                numberLabel: fields.text({
                  label: "Number the cards (optional)",
                  description: "Type Step or Workflow to show Step 1, Step 2 … above each title.",
                }),
                featureFirst: fields.checkbox({
                  label: "Make the first card full width",
                  defaultValue: false,
                }),
                cards: fields.array(
                  fields.object({
                    anchor: fields.text({ label: "Card anchor (optional, lowercase-with-dashes)" }),
                    kicker: fields.text({ label: "Small label above the title (optional)" }),
                    title: text("Title"),
                    body: fields.text({ label: "Paragraph (optional)", multiline: true }),
                    leadLabel: fields.text({ label: "Bold lead label (optional), e.g. Start" }),
                    leadText: fields.text({ label: "Bold lead text (optional)", multiline: true }),
                    bullets: fields.array(text("Bullet", true), {
                      label: "Bullets",
                      itemLabel: (props) => props.value,
                    }),
                    details: fields.array(
                      fields.object({ term: text("Term"), text: text("Text", true) }),
                      { label: "Term and description pairs", itemLabel: (props) => props.fields.term.value },
                    ),
                    footer: fields.array(
                      fields.object({ label: text("Label"), text: text("Text", true) }),
                      { label: "Footer lines (Label: text)", itemLabel: (props) => props.fields.label.value },
                    ),
                  }),
                  {
                    label: "Cards",
                    itemLabel: (props) => props.fields.title.value || "Card",
                    validation: { length: { min: 1 } },
                  },
                ),
                noteLabel: fields.text({ label: "Note label after the cards (optional)" }),
                noteText: fields.text({ label: "Note text after the cards (optional)", multiline: true }),
              }),
            },
            list: {
              label: "List of short points",
              itemLabel: (props) => props.fields.heading.value || "List",
              schema: fields.object({
                anchor: slug("Section anchor (used in #links)"),
                divider: fields.select({
                  label: "Divider line",
                  options: [
                    { label: "Above", value: "top" },
                    { label: "None", value: "none" },
                    { label: "Below", value: "bottom" },
                  ],
                  defaultValue: "top",
                }),
                heading: text("Heading"),
                intro: fields.text({ label: "Introduction (optional)", multiline: true }),
                columns: fields.select({
                  label: "Columns on wide screens",
                  options: [
                    { label: "Two", value: "2" },
                    { label: "Three", value: "3" },
                  ],
                  defaultValue: "2",
                }),
                items: fields.array(
                  fields.object({
                    label: fields.text({ label: "Bold label (optional)" }),
                    text: text("Text", true),
                  }),
                  {
                    label: "Points",
                    itemLabel: (props) => props.fields.text.value,
                    validation: { length: { min: 1 } },
                  },
                ),
              }),
            },
            cta: {
              label: "Call to action",
              itemLabel: (props) => props.fields.heading.value || "Call to action",
              schema: fields.object({
                anchor: slug("Section anchor (used in #links)"),
                divider: fields.select({
                  label: "Divider line",
                  options: [
                    { label: "Above", value: "top" },
                    { label: "None", value: "none" },
                    { label: "Below", value: "bottom" },
                  ],
                  defaultValue: "top",
                }),
                heading: text("Heading"),
                body: fields.text({ label: "Paragraph (optional)", multiline: true }),
                linkLabel: text("Button text"),
                href: fields.text({
                  label: "Button path",
                  description: "A page on this site, starting with /, e.g. /contact",
                  validation: { isRequired: true },
                }),
              }),
            },
          },
          { label: "Sections", validation: { length: { min: 1 } } },
        ),
        evidenceStatus: fields.select({
          label: "Evidence label",
          options: [
            { label: "Used in practice", value: "used-in-practice" },
            { label: "Illustrative model", value: "illustrative" },
            { label: "Exploring", value: "exploring" },
          ],
          defaultValue: "illustrative",
        }),
        limitations: text("Evidence boundary (what this is not)", true),
        nextStepLabel: text("Next step link text"),
        nextStepHref: fields.text({
          label: "Next step path",
          description: "A page on this site, starting with /",
          validation: { isRequired: true },
        }),
        ...governanceFields(),
        // New articles start as drafts: a draft file builds and validates but gets no page.
        publicationStatus: fields.select({
          label: "Editorial status (draft and retired get no page)",
          options: ["draft", "review", "pilot", "published", "retired"].map(
            (value) => ({ label: value, value }),
          ),
          defaultValue: "draft",
        }),
      },
    }),
    caseStudies: collection({
      label: "Case study summaries",
      slugField: "summary",
      path: "content/work/studies/*",
      format: { data: "json" },
      schema: {
        summary: fields.slug({
          name: {
            label: "Public summary",
            validation: { isRequired: true },
          },
          slug: {
            label: "Stable case-study slug",
            description:
              "Leave the existing slug. Kind, route, status, directory filters, and URLs stay in code.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: "Use the existing case-study slug",
              },
            },
          },
        }),
        ...governanceFields(),
      },
    }),
  },
  singletons: {
    home: singleton({
      label: "Home page",
      path: "content/home/page",
      format: "json",
      schema: {
        id: fields.select({
          label: "Stable page ID (fixed)",
          options: [{ label: "home", value: "home" }],
          defaultValue: "home",
        }),
        metaDescription: text("Meta description", true),
        eyebrow: text("Cover eyebrow"),
        headline: text("Headline"),
        headlineAccent: text("Headline accent"),
        philosophy: text("Philosophy line"),
        body: text("Cover body", true),
        caption: text("Avatar caption"),
        ...governanceFields(),
      },
    }),
    about: singleton({
      label: "About page",
      path: "content/about/page",
      format: "json",
      schema: {
        id: fields.select({
          label: "Stable page ID (fixed)",
          options: [{ label: "about", value: "about" }],
          defaultValue: "about",
        }),
        metaDescription: text("Meta description", true),
        eyebrow: text("Eyebrow"),
        headline: text("Headline"),
        lead: fields.array(text("Lead paragraph", true), {
          label: "Lead paragraphs",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1 } },
        }),
        philosophyLabel: text("Philosophy label"),
        philosophyHeading: text("Philosophy heading"),
        principles: fields.array(
          fields.object({
            name: text("Principle name"),
            body: text("Principle body", true),
          }),
          {
            label: "Principles",
            itemLabel: (props) => props.fields.name.value,
            validation: { length: { min: 3 } },
          },
        ),
        leadershipApproach: text("Leadership approach", true),
        approachEyebrow: text("Approach navigation label"),
        approachHeading: text("Approach heading"),
        approachIntro: text("Approach introduction", true),
        careerHeading: text("Career heading"),
        careerIntro: text("Career introduction", true),
        educationHeading: text("Education heading"),
        education: fields.array(text("Education item"), {
          label: "Education",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1 } },
        }),
        practiceEyebrow: text("Practice eyebrow"),
        practiceHeading: text("Practice heading"),
        practiceIntro: text("Practice introduction", true),
        exploreHeading: text("Explore heading"),
        beyondLabel: text("Beyond work heading"),
        beyondHeading: text("Interest details toggle"),
        beyondIntro: text("Beyond work summary", true),
        interests: fields.array(
          fields.object({
            id: slug("Interest ID"),
            title: text("Interest title"),
            detail: text("Interest detail", true),
            connection: text("Interest connection", true),
          }),
          {
            label: "Interests",
            itemLabel: (props) => props.fields.title.value,
            validation: { length: { min: 1 } },
          },
        ),
        valuesLabel: text("Values label"),
        values: fields.array(text("Value"), {
          label: "Values",
          itemLabel: (props) => props.value,
          validation: { length: { min: 3 } },
        }),
        contactHeading: text("Contact heading"),
        ...governanceFields(),
      },
    }),
    automotive: singleton({
      label: "Automotive Maintenance & DIY",
      path: "content/workshop/automotive",
      format: "json",
      schema: {
        description: text("Page description", true),
        origin: fields.array(text("Paragraph", true), {
          label: "How It Started",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1 } },
        }),
        sections: fields.array(
          fields.object({
            topic: fields.select({
              label: "Topic",
              options: automotiveTopics.map(({ value, label }) => ({ value, label })),
              defaultValue: "maintenance",
            }),
            paragraphs: fields.array(text("Paragraph", true), {
              label: "Section paragraphs",
              itemLabel: (props) => props.value,
              validation: { length: { min: 1 } },
            }),
          }),
          {
            label: "Populated sections",
            itemLabel: (props) => props.fields.topic.value,
          },
        ),
        ...governanceFields(),
      },
    }),
    vehicleProfiles: singleton({
      label: "Workshop Vehicle Profiles",
      path: "content/workshop/vehicle-profiles",
      format: "json",
      schema: {
        profiles: fields.array(
          fields.object({
            slug: slug("Profile URL slug"),
            name: text("Vehicle name"),
            summary: text("Summary", true),
            notes: fields.array(fields.object({
              title: text("Title"),
              status: text("Research or work status"),
              description: text("Description", true),
            }), { label: "Research and planning notes", itemLabel: (props) => props.fields.title.value }),
            sourceLabel: text("Source title"),
            sourceUrl: fields.url({ label: "Source URL", validation: { isRequired: true } }),
            sourceScope: text("What this source supports", true),
          }),
          { label: "Vehicle profiles", itemLabel: (props) => props.fields.name.value },
        ),
        ...governanceFields(),
      },
    }),
    verification: lessonSingleton(
      "verification",
      "Verification lesson",
      "Responsible AI",
    ),
    readingCodeAndYaml: lessonSingleton(
      "reading-code-and-yaml",
      "Reading code and YAML",
      "Builder",
    ),
    mcpVersusRest: lessonSingleton(
      "mcp-vs-rest-api",
      "MCP versus REST",
      "Builder",
    ),
  },
});
