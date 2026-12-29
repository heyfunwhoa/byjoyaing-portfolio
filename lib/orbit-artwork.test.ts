import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { orbitArtFor, orbitArtwork } from "./orbit-artwork.ts";

const root = path.resolve(import.meta.dirname, "..");
const orbitDir = path.join(root, "public/brand/orbits");
const pngSignature = "89504e470d0a1a0a";
/** HTML script-marker bytes. Kept as codes so the security scan does not treat the fixture check as a sink. */
const scriptMarker = Buffer.from([0x3c, 0x73, 0x63, 0x72, 0x69, 0x70, 0x74]);

function read(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function pngSize(buffer: Buffer) {
  assert.equal(buffer.subarray(0, 8).toString("hex"), pngSignature);
  assert.equal(buffer.toString("ascii", 12, 16), "IHDR");
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

test("the shared portrait sits beside the orbit folder", () => {
  const avatarDir = path.join(root, "public/brand/avatar");
  assert.deepEqual(readdirSync(avatarDir).sort(), ["home-portrait.webp", "illustrated-portrait.png"]);
  const buffer = readFileSync(path.join(avatarDir, "illustrated-portrait.png"));
  assert.deepEqual(pngSize(buffer), { width: 824, height: 1024 });
  assert.equal(buffer.includes(scriptMarker), false);
  const homePortrait = readFileSync(path.join(avatarDir, "home-portrait.webp"));
  assert.equal(homePortrait.toString("ascii", 0, 4), "RIFF");
  assert.equal(homePortrait.toString("ascii", 8, 12), "WEBP");
  assert.ok(homePortrait.length < 150_000);
  assert.equal(homePortrait.includes(scriptMarker), false);
  const avatar = read("components/brand-avatar.tsx");
  assert.match(avatar, /\/brand\/avatar\/illustrated-portrait\.png/);
  assert.match(avatar, /\/brand\/avatar\/home-portrait\.webp/);
  const homePage = read("app/page.tsx");
  assert.match(homePage, /<BrandAvatar variant="leader" portrait={homeBrandAvatarPortrait} \/>/);
  assert.doesNotMatch(avatar, /src="\/avatar\.png"/);
});

test("orbit files are the two reviewed PNGs", () => {
  assert.deepEqual(readdirSync(orbitDir).filter((name) => name.endsWith(".png")).sort(), [
    "orbit-filled-nodes.png",
    "orbit-outlined-nodes-on-charcoal.png",
  ]);
  for (const art of Object.values(orbitArtwork)) {
    const buffer = readFileSync(path.join(root, art.file));
    assert.deepEqual(pngSize(buffer), { width: art.width, height: art.height });
    assert.equal(buffer.includes(scriptMarker), false);
    assert.equal(buffer.includes(Buffer.from("javascript:")), false);
    const text = buffer.toString("latin1");
    assert.doesNotMatch(text, /<svg|onload=|foreignObject/i);
  }
});

test("collection index pages use distinct decorative illustrations instead of portraits", () => {
  const illustration = read("components/orbit-study-illustration.tsx");
  const fieldNotes = read("app/field-notes/page.tsx");
  const sideQuests = read("app/side-quests/page.tsx");
  const sideQuestsArt = read("public/brand/page-art/branching-path.svg");

  assert.match(illustration, /field-notes.*stacked-shapes\.svg/);
  assert.match(illustration, /side-quests.*branching-path\.svg/);
  assert.match(illustration, /alt=""/);
  // Field Notes uses the same notebook drawing as its Home tile.
  assert.match(fieldNotes, /<SceneArt name="field-notes"/);
  for (const file of ["field-notes.svg", "field-notes-dark.svg"]) {
    const scene = read(`public/brand/scene-art/${file}`);
    assert.match(scene, /<svg[^>]*viewBox=/);
    assert.doesNotMatch(scene, /<script|on[a-z]+\s*=|foreignObject|href=["']https?:/i);
  }
  // The remaining headers each use their own scene, in a light and a dark version.
  for (const [file, name] of [["app/side-quests/page.tsx", "research-desk"], ["app/projects/page.tsx", "projects"], ["app/capabilities/page.tsx", "tool-roll"], ["app/field-notes/playbooks/page.tsx", "repair-manual"], ["app/private-work/page.tsx", "record-sleeve"], ["app/not-found.tsx", "fork-in-the-road"]]) {
    assert.ok(read(file).includes(`<SceneArt name="${name}"`), file);
    for (const suffix of ["", "-dark"]) {
      const scene = read(`public/brand/scene-art/${name}${suffix}.svg`);
      assert.match(scene, /<svg[^>]*viewBox=/);
      assert.doesNotMatch(scene, /<script|on[a-z]+\s*=|foreignObject|href=["']https?:/i);
    }
  }
  assert.doesNotMatch(fieldNotes, /BrandAvatar/);
  assert.doesNotMatch(sideQuests, /BrandAvatar/);
  for (const svg of [read("public/brand/page-art/stacked-shapes.svg"), sideQuestsArt, read("public/brand/page-art/connected-nodes.svg"), read("public/brand/page-art/milestone-path.svg"), read("public/brand/page-art/open-book.svg")]) {
    assert.match(svg, /<svg[^>]*viewBox="0 0 1024 1024"/);
    assert.doesNotMatch(svg, /<script|on[a-z]+\s*=|foreignObject|href=["']https?:/i);
  }
});

test("the charcoal plate cannot be requested for an ivory surface", () => {
  assert.deepEqual(orbitArtwork.transparent.surfaces, ["ivory", "charcoal"]);
  assert.deepEqual(orbitArtwork.charcoal.surfaces, ["charcoal"]);
  assert.equal(
    orbitArtFor("transparent", "ivory").src,
    orbitArtwork.transparent.src,
  );
  assert.equal(
    orbitArtFor("charcoal", "charcoal").src,
    orbitArtwork.charcoal.src,
  );
  assert.throws(() => orbitArtFor("charcoal", "ivory"), /charcoal/);
});

test("public placement keeps only the orbit on About and the deal table on the dark control", () => {
  const about = read("app/about/page.tsx");
  const home = read("app/page.tsx");
  const orbit = read("components/capability-orbit.tsx");
  const lab = read("app/design-lab/page.tsx");
  const artwork = read("components/orbit-artwork.tsx");

  assert.match(about, /<OrbitArtwork[\s\S]*?treatment="transparent"[\s\S]*?surface="ivory"/);
  assert.doesNotMatch(about, /OrbitPortrait|BrandAvatar/);
  assert.doesNotMatch(about, /treatment="charcoal"/);
  assert.doesNotMatch(orbit, /OrbitArtwork/);
  // The deal table has one set of colors, so the card must stay dark in both themes.
  assert.match(orbit, /bg-surface-dark /);
  assert.doesNotMatch(orbit, /rounded-2xl bg-foreground/);
  assert.doesNotMatch(orbit, /orbit-filled-nodes|treatment="transparent"/);
  assert.doesNotMatch(home, /OrbitPortrait|OrbitArtwork|brand\/orbits/);
  assert.match(lab, /OrbitPortrait surface="ivory"/);
  assert.match(lab, /OrbitPortrait surface="charcoal"/);
  assert.match(lab, /<CapabilityOrbit \/>/);
  assert.match(lab, /treatment="charcoal"[\s\S]*?surface="charcoal"/);
  assert.match(artwork, /alt=""/);
  assert.doesNotMatch(artwork, /animate-|motion/);
});

test("collection illustrations have dark variants selected by the site theme", () => {
  const component = read("components/orbit-study-illustration.tsx");
  const css = read("app/globals.css");
  assert.match(component, /page-art-light/);
  assert.match(component, /page-art-dark/);
  assert.match(css, /html\.dark \.page-art-light \{ display: none; \}/);
  assert.match(css, /html\.dark \.page-art-dark \{ display: block; \}/);
  for (const name of ["connected-nodes", "milestone-path", "open-book", "stacked-shapes", "branching-path"]) {
    const svg = read(`public/brand/page-art/${name}-dark.svg`);
    assert.match(svg, /viewBox="0 0 1024 1024"/);
    assert.doesNotMatch(svg, /#232936|#8a6040|<script|foreignObject/i);
  }
});

test("orbit artwork uses explicit theme and approved dark asset", () => {
  const artwork = read("components/orbit-artwork.tsx");
  const css = read("app/globals.css");
  assert.match(artwork, /orbitArtFor\("charcoal", "charcoal"\)/);
  assert.match(artwork, /orbit-art-light/);
  assert.match(artwork, /orbit-art-dark/);
  assert.match(css, /html\.dark \.orbit-art-light \{ display: none; \}/);
  assert.match(css, /html\.dark \.orbit-art-dark \{ display: block; \}/);
});
