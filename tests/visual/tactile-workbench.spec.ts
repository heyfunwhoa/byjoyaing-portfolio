import { expect, test } from "@playwright/test";

const story = "/iframe.html?id=design-lab-tactile-workbench--interactions&viewMode=story";
test.beforeEach(async ({page}) => { await page.goto(story); await expect(page.getByRole("heading",{name:"Advanced tactile patterns"})).toBeVisible(); });
test("range bounds, divider keyboard and reset",async({page})=>{
  const low=page.getByRole("slider",{name:"Lower threshold"});
  await low.focus(); await page.keyboard.press("ArrowRight");
  await expect(low).toHaveAttribute("aria-valuenow","21");
  await page.getByRole("button",{name:"Reset thresholds"}).click();
  await expect(low).toHaveAttribute("aria-valuenow","20");
  const divider=page.getByRole("separator",{name:"Evidence pane width"});
  await divider.focus();await page.keyboard.press("End");await expect(divider).toHaveAttribute("aria-valuenow","75");
  await page.keyboard.press("Home");await expect(divider).toHaveAttribute("aria-valuenow","25");
});
test("search, focus restoration and decision state",async({page})=>{
  const trigger=page.getByRole("button",{name:"Open discovery search"});
  await trigger.click();const dialog=page.getByRole("dialog");
  await dialog.getByRole("textbox",{name:"Search sections"}).fill("field");
  await dialog.getByRole("button",{name:"Field Notes"}).click();
  await expect(trigger).toBeFocused();
  await expect(page.getByText("Selected: Field Notes",{exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Not yet",exact:true}).click();
  await expect(page.getByText("Keep the claim unverified and investigate.")).toBeVisible();
  await page.getByRole("button",{name:"Restart decision"}).click();
  await expect(page.getByText("Keep the claim unverified and investigate.")).toHaveCount(0);
});
test("component inspection and containment",async({page})=>{
  const card=page.locator("article").filter({has:page.getByRole("heading",{name:"Multi-thumb range",exact:true})});
  await card.getByRole("button",{name:"Usage",exact:true}).click();
  await expect(card.getByText("Bound a numeric interval.")).toBeVisible();
  await card.getByRole("button",{name:"Preview",exact:true}).click();
  await expect(card.getByRole("slider",{name:"Lower threshold"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test("catalog search, category filters and reset", async ({page})=>{
  const search=page.getByRole("searchbox",{name:"Find an interaction"});
  await expect(page.getByText("31 of 31 demonstrations",{exact:true})).toBeVisible();
  await search.fill("multi-thumb");
  await expect(page.getByText("1 of 31 demonstrations",{exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Multi-thumb range",exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Before and after",exact:true})).toBeHidden();
  await page.getByRole("group",{name:"Interaction category"}).getByRole("button",{name:"Motion",exact:true}).click();
  await expect(page.getByText("0 of 31 demonstrations",{exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Clear filters"}).click();
  await expect(page.getByText("31 of 31 demonstrations",{exact:true})).toBeVisible();
  await page.getByRole("group",{name:"Preview width"}).getByRole("button",{name:"Phone",exact:true}).click();
  expect((await page.locator("[data-tactile-canvas]").boundingBox())!.width).toBeLessThanOrEqual(390);
});
