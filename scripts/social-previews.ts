import { chromium } from "@playwright/test";
import { site } from "../src/config/site";

async function render() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      reducedMotion: "reduce",
      colorScheme: "light",
    });
    await page.goto("http://127.0.0.1:38656/");
    await page.addStyleTag({ path: "scripts/social-previews.css" });
    await page.evaluate(async (domain) => {
      const poster = document.createElement("div");
      poster.id = "poster";
      poster.className = "dots opener";
      const title = document.querySelector(".opener h1");
      if (!title) throw new Error("Missing homepage title");
      poster.innerHTML = `
        <div class="copy">
          <div class="signature"><img src="/branding/symbol-white.svg" alt="">${domain}</div>
          <div class="name"></div>
          <p>Student &amp; Web Developer</p>
        </div>
        <figure class="scene"><img src="/images/profile/cat-day.webp" alt=""></figure>`;
      poster.querySelector(".name")?.append(title.cloneNode(true));
      document.body.replaceChildren(poster);
      await Promise.all(Array.from(document.images, (image) => image.decode()));
      await document.fonts.ready;
    }, new URL(site.url).hostname);
    await page.locator("#poster").screenshot({ path: "public/og/home.png" });
  } finally {
    await browser.close();
  }
}
render();
