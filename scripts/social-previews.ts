import { chromium } from "@playwright/test";
import { site } from "../src/config/site";
import { projects } from "../src/data/projects";

const designs = {
  home: ["Luong Tuan", "Dung", "Student & Developer"],
  "thu-dental": ["Thu Dental", "Clinic", "Clinic website"],
  dungship: ["Dung", "Ship", "Django publishing platform"],
  "quiet-interval": ["Quiet", "Interval", "Pomodoro timer"],
};

async function render() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      reducedMotion: "reduce",
    });
    // Keep the production font faces and replace the page with the print layout.
    await page.route("**/*", async (route) => {
      if (route.request().resourceType() === "document") {
        const response = await route.fetch();
        const html = await response.text();
        const root = html.match(/<html[^>]*>/)?.[0];
        const styles = html.match(/<link rel="stylesheet"[^>]*>/g);
        if (!root || !styles) throw new Error("Missing production font styles");
        return route.fulfill({
          contentType: "text/html",
          body: `<!doctype html>${root}<head>${styles.join("")}</head><body></body></html>`,
        });
      }
      return route.continue();
    });
    await page.goto("http://127.0.0.1:38656/");
    await page.addStyleTag({ path: "scripts/social-previews.css" });
    for (const project of [undefined, ...projects]) {
      const slug = project?.slug ?? "home";
      const [first, last, subtitle] = designs[slug];
      const symbol =
        slug === "home" || slug === "dungship" ? "white" : "cobalt";
      const poster = `
        <div id="poster" class="${slug}">
          <div class="byline"><img src="/branding/symbol-${symbol}.svg" alt="">${project ? site.name : ""}</div>
          <div class="title">${first}<i>${last}</i><div class="subtitle">${subtitle}</div></div>
          <div class="domain">${new URL(site.url).hostname}</div>
          <svg viewBox="0 0 1200 630" fill="none" aria-hidden="true">
            <path d="M430 671 C 605 600 816 470 690 403 C580 345 510 612 807 407" stroke="currentColor" stroke-width="4" stroke-dasharray="9 12" stroke-linecap="round"/>
          </svg>
          <div class="art"><img src="${project?.screenshot ?? "/branding/plane.webp"}" alt=""></div>
        </div>`;
      await page.evaluate(async (markup) => {
        document.body.innerHTML = markup;
        await Promise.all(
          Array.from(document.images, (image) => image.decode()),
        );
        await document.fonts.ready;
      }, poster);
      await page
        .locator("#poster")
        .screenshot({ path: `public/og/${slug}.png` });
    }
  } finally {
    await browser.close();
  }
}
render();
