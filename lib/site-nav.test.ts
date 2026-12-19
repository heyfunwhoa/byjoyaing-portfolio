import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { officialToolWebsites, socialProfiles } from "./portfolio/external-links.ts";
import { isActive, menuPanelClass, navCurrent, primaryNav } from "./site-nav.ts";

test("primary navigation keeps the four public destinations", () => {
  // Work and Projects (/side-quests) are out of the header for the staged release; the footer and Home still link to both.
  assert.deepEqual(
    primaryNav.map((link) => link.href),
    ["/about", "/experience", "/field-notes", "/contact"],
  );
});

test("case-study URLs highlight the registry kind and leave unclassified paths quiet", () => {
  assert.equal(isActive("/", "/"), true);
  assert.equal(isActive("/about", "/"), false);
  assert.equal(isActive("/experience", "/experience"), true);
  assert.equal(isActive("/work/detector-coverage-atlas", "/experience"), false);
  assert.equal(isActive("/work/detector-coverage-atlas", "/side-quests"), true);
  assert.equal(isActive("/work/competitive-intelligence-engine", "/experience"), true);
  assert.equal(isActive("/work/competitive-intelligence-engine", "/side-quests"), false);
  assert.equal(isActive("/work/storytelling-guide", "/experience"), true);
  assert.equal(isActive("/work/storytelling-guide", "/side-quests"), false);
  assert.equal(isActive("/side-quests", "/side-quests"), true);
  assert.equal(isActive("/builder-academy", "/side-quests"), true);
  assert.equal(isActive("/builder-academy/programming", "/side-quests"), true);
  assert.equal(isActive("/builder-academy/identity-journey", "/side-quests"), true);
  assert.equal(isActive("/builder-academy", "/experience"), false);
  assert.equal(navCurrent("/builder-academy", "/side-quests"), "true");
  // Supporting pages highlight the same section their breadcrumb names as parent.
  assert.equal(isActive("/projects", "/side-quests"), true);
  assert.equal(isActive("/account-signal", "/side-quests"), true);
  assert.equal(isActive("/experience", "/experience"), true);
  assert.equal(isActive("/capabilities/revenue-strategy", "/side-quests"), true);
  assert.equal(isActive("/capabilities/revenue-strategy", "/experience"), false);
  assert.equal(isActive("/private-work", "/field-notes"), true);
  assert.equal(isActive("/experience", "/side-quests"), false);
  assert.equal(isActive("/field-notes/multithreading", "/field-notes"), true);
  assert.equal(isActive("/contact", "/contact"), true);
  assert.equal(navCurrent("/experience", "/experience"), "page");
  assert.equal(navCurrent("/work/competitive-intelligence-engine", "/experience"), "true");
  assert.equal(navCurrent("/work/detector-coverage-atlas", "/experience"), undefined);
  assert.equal(navCurrent("/field-notes/multithreading", "/field-notes"), "true");
});

test("a closed mobile menu is hidden and an open menu hangs from the header", () => {
  const closed = menuPanelClass(false);
  assert.match(closed, /\bhidden\b/);
  assert.equal(closed.includes("fixed"), false);
  assert.equal(closed.includes("absolute"), false);
  assert.match(closed, /lg:flex/);
  const open = menuPanelClass(true);
  assert.match(open, /\babsolute\b/);
  assert.match(open, /\btop-full\b/);
  assert.equal(open.includes("fixed"), false);
  assert.equal(open.includes("hidden"), false);
  assert.equal(open.includes("4.75rem"), false);
  assert.match(open, /--site-header-offset/);
  assert.match(open, /\blg:static\b/);
  assert.match(open, /lg:flex/);
});

test("public profile icons use known destinations and clear accessible names", () => {
  assert.deepEqual(socialProfiles.map((item) => item.id), ["linkedin", "github"]);
  assert.equal(socialProfiles[0].href, "https://www.linkedin.com/in/kristenaing");
  assert.equal(socialProfiles[1].href, "https://github.com/heyfunwhoa");
  const links = readFileSync(new URL("../components/social-links.tsx", import.meta.url), "utf8");
  assert.match(links, /aria-label=\{/);
  assert.match(links, /rel="noopener noreferrer"/);
  assert.match(links, /min-h-11 min-w-11/);
  assert.match(links, /logos\/social\/linkedin\.svg/);
  assert.match(links, /logos\/technology\/github\.svg/);
  assert.doesNotMatch(links, /from "lucide-react"/);
  const linkedinSvg = readFileSync(new URL("../public/logos/social/linkedin.svg", import.meta.url), "utf8");
  assert.doesNotMatch(linkedinSvg.toLowerCase(), /<script|javascript:|onload=|foreignobject/);
  const contact = readFileSync(new URL("../app/contact/page.tsx", import.meta.url), "utf8");
  const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /<SocialLinks placement="footer"/);
  assert.match(layout, /sameAs: socialProfiles\.map/);
  const form = readFileSync(new URL("../app/inquiry-form.tsx", import.meta.url), "utf8");
  assert.match(form, /href=\{linkedinProfile\.href\}/);
  for (const source of [contact, form, layout]) {
    assert.doesNotMatch(source, /mailto:|<EmailLink|CONTACT_INBOX|CONTACT_REPLY_TO/i);
  }
});

test("the public name is Kristen Aing and joy. still appears on header hover and focus", () => {
  const header = readFileSync(new URL("../components/site-header.tsx", import.meta.url), "utf8");
  assert.match(header, />Kristen Aing</);
  assert.equal(header.includes("Kristen Joy Aing"), false);
  assert.match(header, /group-hover\/brand:block group-focus-visible\/brand:block/);
  assert.match(header, />\s*joy\.\s*</);
  const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /<span className="font-display text-accent">joy\.<\/span>/);
  assert.match(layout, /<span>Kristen Aing<\/span>/);
  assert.equal(layout.includes("Kristen Joy Aing"), false);
});

test("Home, About and Contact omit external booking links", () => {
  for (const path of ["../app/page.tsx", "../app/about/page.tsx", "../app/contact/page.tsx"]) {
    const page = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.doesNotMatch(page, /PUBLIC_BOOKING_URL|cal(?:endly)?\.com\/|book a time/i);
  }
});

test("contact offers one form with editable work-example context", () => {
  const contact = readFileSync(new URL("../app/contact/page.tsx", import.meta.url), "utf8");
  const form = readFileSync(new URL("../app/inquiry-form.tsx", import.meta.url), "utf8");
  assert.match(contact, /Let&apos;s talk about the work\./);
  assert.doesNotMatch(contact, /A deeper look, with context/);
  assert.doesNotMatch(contact, /For a quick conversation/);
  assert.doesNotMatch(contact, /product-marketing/);
  assert.equal((form.match(/<form\b/g) ?? []).length, 1);
  assert.doesNotMatch(form, /sampleFocus|chooseMode|Contact type/);
  assert.match(form, /const prefill = selectedPlaybook/);
  assert.match(form, /defaultValue=\{prefill\}/);
  assert.match(form, /I review requests for work examples individually/);
  assert.match(form, /id="access"/);
  assert.match(form, /id="write"/);
});

test("nav motion does not replace the mobile menu's focus, Escape, or current-page behavior", () => {
  const nav = readFileSync(new URL("../components/site-header.tsx", import.meta.url), "utf8");
  assert.match(nav, /<SocialLinks placement="header"/);
  assert.match(nav, /nav-panel-enter/);
  assert.match(nav, /data-nav-underline/);
  assert.doesNotMatch(nav, /nav-interactive|data-tucked/);
  assert.match(nav, /navCurrent\(pathname, link\.href\)/);
  assert.match(nav, /closeFromKeyboard/);
  assert.match(nav, /setAttribute\("inert"/);
  assert.match(nav, /aria-expanded=\{open\}/);
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /\.nav-underline/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test("outbound tool icons are restricted to recognized product destinations", () => {
  for (const [id, url] of Object.entries(officialToolWebsites)) {
    assert.match(id, /^[a-z][a-z0-9]*$/);
    assert.match(url, /^https:\/\//);
    assert.equal(url.includes("localhost"), false);
  }
  assert.equal("schema" in officialToolWebsites, false);
  assert.equal("ingest" in officialToolWebsites, false);
  const tools = readFileSync(new URL("../components/toolkit-explorer.tsx", import.meta.url), "utf8");
  const sections = readFileSync(new URL("./portfolio/toolkit-sections.ts", import.meta.url), "utf8");
  assert.match(sections, /officialToolWebsites\[id\]/);
  assert.match(tools, /href=\{tool.href\}/);
  assert.match(tools, /rel="noopener noreferrer"/);
});
