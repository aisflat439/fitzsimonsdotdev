import { readdirSync } from "node:fs";
import { join, sep } from "node:path";
import { expect, test } from "@playwright/test";

// Every page in the built site, so a new post or page is covered without touching this file.
const dist = join(process.cwd(), "dist");
const pages = readdirSync(dist, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith("index.html"))
  .map((file) => "/" + file.split(sep).slice(0, -1).join("/"))
  .map((path) => (path.endsWith("/") ? path : path + "/"))
  .sort();

const phones = [
  { name: "small phone", width: 320, height: 568 },
  { name: "phone", width: 390, height: 844 },
];

test("the built site has pages to check", () => {
  expect(pages.length).toBeGreaterThan(0);
});

for (const phone of phones) {
  test.describe(`${phone.name} (${phone.width}px wide)`, () => {
    test.use({ viewport: { width: phone.width, height: phone.height }, isMobile: true, hasTouch: true });

    for (const path of pages) {
      test(`${path} fits the screen`, async ({ page }) => {
        await page.goto(path);

        const layout = await page.evaluate(() => {
          const screenWidth = document.documentElement.clientWidth;

          // Content inside something that scrolls sideways on its own, like a code block, is fine.
          const scrollsSideways = (element: Element) => {
            for (let parent = element.parentElement; parent; parent = parent.parentElement) {
              const overflow = getComputedStyle(parent).overflowX;
              if ((overflow === "auto" || overflow === "scroll") && parent.scrollWidth > parent.clientWidth) return true;
            }
            return false;
          };

          const describe = (element: Element) => {
            const classes = element.className ? `.${String(element.className).trim().split(/\s+/).join(".")}` : "";
            return `<${element.tagName.toLowerCase()}${classes}>`;
          };
          const visible = [...document.querySelectorAll("body *")].filter((element) => {
            const box = element.getBoundingClientRect();
            return box.width > 0 && box.height > 0 && getComputedStyle(element).visibility !== "hidden";
          });

          // A box that sticks out past either edge of the screen.
          const offScreen = visible
            .filter((element) => {
              const box = element.getBoundingClientRect();
              return (box.right > screenWidth + 1 || box.left < -1) && !scrollsSideways(element);
            })
            .slice(0, 5)
            .map((element) => {
              const box = element.getBoundingClientRect();
              return `${describe(element)} spans ${Math.round(box.left)}px to ${Math.round(box.right)}px`;
            });

          // Content that is wider than its own box, like a long word in a heading that can't wrap.
          const spilling = visible.filter(
            (element) =>
              element.scrollWidth > element.clientWidth + 1 &&
              getComputedStyle(element).overflowX === "visible" &&
              getComputedStyle(element).display !== "inline" &&
              !scrollsSideways(element),
          );
          const tooWide = spilling
            .filter((element) => !spilling.some((other) => other !== element && element.contains(other)))
            .slice(0, 5)
            .map(
              (element) =>
                `${describe(element)} "${element.textContent?.trim().slice(0, 40)}" needs ${element.scrollWidth}px but has ${element.clientWidth}px`,
            );

          return { screenWidth, pageWidth: document.documentElement.scrollWidth, offScreen, tooWide };
        });

        expect.soft(layout.pageWidth, "the page is wider than the screen, so it scrolls sideways").toBeLessThanOrEqual(
          layout.screenWidth,
        );
        expect.soft(layout.offScreen, "these elements run off the edge of the screen").toEqual([]);
        expect.soft(layout.tooWide, "this content is wider than the space it has").toEqual([]);
      });
    }
  });
}
