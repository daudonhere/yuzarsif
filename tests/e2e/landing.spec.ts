import { expect, test, type Page } from "@playwright/test";

const viewports = [
  { name: "320", width: 320, height: 740 },
  { name: "360", width: 360, height: 800 },
  { name: "390", width: 390, height: 844 },
  { name: "414", width: 414, height: 896 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 900 },
  { name: "1280", width: 1280, height: 900 },
  { name: "1440", width: 1440, height: 960 },
  { name: "1920", width: 1920, height: 1080 },
];

async function assertNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    const body = document.body;
    const offenders: string[] = [];
    const nodes = Array.from(document.querySelectorAll("body *"));
    for (const node of nodes) {
      const el = node as HTMLElement;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      if (rect.right > window.innerWidth + 1 || rect.left < -1) {
        const id = el.id ? `#${el.id}` : "";
        const cls =
          el.className && typeof el.className === "string"
            ? "." + el.className.trim().split(/\s+/).slice(0, 3).join(".")
            : "";
        offenders.push(
          `${el.tagName.toLowerCase()}${id}${cls}@${Math.round(rect.left)}-${Math.round(rect.right)}`
        );
        if (offenders.length >= 8) break;
      }
    }
    return {
      scrollWidth: Math.max(root.scrollWidth, body.scrollWidth),
      clientWidth: root.clientWidth,
      offenders,
    };
  });

  expect(
    overflow.scrollWidth,
    `horizontal overflow at ${await page.evaluate(() => window.innerWidth)}px: ${overflow.offenders.join(", ")}`
  ).toBeLessThanOrEqual(overflow.clientWidth + 1);
}

test("desktop navigation and key interactions work", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/");

  await expect(page.locator("h1").first()).toContainText("Membangun");
  await expect(page.locator("h1").first()).toContainText("Berdaya");
  await expect(page.locator("#beranda").getByText("Merawat Amanah Umat").last()).toBeVisible();
  await expect(page.getByRole("link", { name: "Donasi Sekarang" }).first()).toBeVisible();

  const sectionOrder = await page
    .locator("main section[id]")
    .evaluateAll((nodes) => nodes.map((node) => node.id));
  expect(sectionOrder).toEqual([
    "beranda",
    "tentang",
    "program",
    "donasi",
    "blog",
    "prinsip",
    "faq",
  ]);

  const about = page.locator("#tentang");
  for (const label of [
    "Pilar Program",
    "Jenjang Pendidikan",
    "Tujuan Bersama",
    "Kelompok Sasaran",
  ]) {
    expect(await about.getByText(label, { exact: true }).count()).toBe(0);
  }

  for (const [label, id] of [
    ["Tentang", "tentang"],
    ["Program", "program"],
    ["Donasi", "donasi"],
    ["Blog", "blog"],
    ["Prinsip", "prinsip"],
    ["FAQ", "faq"],
  ]) {
    await page.locator("header").getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeVisible();
  }

  const next = page.getByRole("button", { name: "Program berikutnya" }).first();
  const prev = page.getByRole("button", { name: "Program sebelumnya" }).first();
  const live = page.locator('#program [aria-live="polite"]');
  await next.click();
  await expect(live).toContainText("Program 2 dari 4");
  await prev.click();
  await expect(live).toContainText("Program 1 dari 4");

  const blog = page.locator("#blog");
  await expect(blog.getByText("Blog Yayasan")).toBeVisible();
  await expect(blog.getByText("Mengapa Asrama Layak Menjadi Prioritas Pertama")).toBeVisible();

  const prinsip = page.locator("#prinsip");
  await expect(prinsip.locator('article[aria-live="polite"]')).toContainText("Transparan");
  await prinsip.getByRole("button", { name: "Prinsip berikutnya" }).click();
  await expect(prinsip.locator('article[aria-live="polite"]')).toContainText("Terverifikasi");

  const faq = page.locator("#faq");
  await faq.scrollIntoViewIfNeeded();
  const firstQuestion = faq.getByRole("button", { name: "Bagaimana donasi saya disalurkan?" });
  await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
  const secondQuestion = faq.getByRole("button", {
    name: "Bisakah saya berdonasi khusus untuk pembangunan pesantren?",
  });
  await secondQuestion.click();
  await expect(
    faq.getByText("Sampaikan tujuan donasi Anda saat menghubungi pengurus")
  ).toBeVisible();
  await expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
  await secondQuestion.click();
  await expect(secondQuestion).toHaveAttribute("aria-expanded", "false");

  await page.locator("header").getByRole("link", { name: "Donasi Sekarang" }).click();
  await expect(page).toHaveURL(/\/#donasi$/);

  await assertNoHorizontalOverflow(page);
});

test("hero carousel moves between slides", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/");

  const hero = page.locator("#beranda");
  const live = hero.locator('[aria-live="polite"]');
  await expect(page.locator("h1").first()).toContainText("Membangun");
  await expect(page.locator("h1").first()).toContainText("Berdaya");
  await expect(live).toContainText("Slide 1 dari 3: Membangun Generasi Berdaya");

  await hero.getByRole("button", { name: "Slide hero berikutnya" }).click();
  await expect(live).toContainText("Slide 2 dari 3: Ruang Belajar yang Layak dan Aman");
  await expect(hero.getByRole("img", { name: /Pekerja membangun dinding bata/ })).toBeVisible();

  await hero.getByRole("button", { name: "Slide hero sebelumnya" }).click();
  await expect(live).toContainText("Slide 1 dari 3: Membangun Generasi Berdaya");
});

test("hero carousel advances automatically and can be paused", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/");

  const hero = page.locator("#beranda");
  const live = hero.locator('[aria-live="polite"]');
  await expect(live).toContainText("Slide 1 dari 3", { timeout: 3000 });
  await expect(live).toContainText("Slide 2 dari 3", { timeout: 8000 });

  await hero.getByRole("button", { name: "Jeda carousel hero" }).click();
  await page.mouse.move(0, 0);
  const pausedText = (await live.textContent()) ?? "";
  await page.waitForTimeout(5200);
  expect(await live.textContent()).toBe(pausedText);

  await hero.getByRole("button", { name: "Putar carousel hero" }).click();
  await page.mouse.move(0, 0);
  await expect(live).toContainText("Slide 3 dari 3", { timeout: 8000 });
});

test("header stays afloat and clears hero content", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/");

  const header = page.locator("header");
  const headerBox = await header.boundingBox();
  const badgeBox = await page
    .locator("#beranda")
    .getByText("Yayasan Yuzarsif • Merawat Amanah Umat")
    .boundingBox();
  expect(headerBox).not.toBeNull();
  expect(badgeBox).not.toBeNull();
  expect(badgeBox!.y).toBeGreaterThan(headerBox!.y + headerBox!.height);

  const topBefore = headerBox!.y;
  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.waitForFunction(() => window.scrollY > 1000);
  const topAfter = (await header.boundingBox())?.y ?? 0;
  expect(topAfter).toBeCloseTo(topBefore, 0);
  await expect(header).toBeVisible();

  await page.locator("header").getByRole("link", { name: "FAQ", exact: true }).click();
  await expect(page).toHaveURL(/\/#faq$/);
  expect((await header.boundingBox())?.y).toBeCloseTo(topBefore, 0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const mobileHeaderBox = await header.boundingBox();
  const mobileBadgeBox = await page
    .locator("#beranda")
    .getByText("Yayasan Yuzarsif • Merawat Amanah Umat")
    .boundingBox();
  expect(mobileHeaderBox).not.toBeNull();
  expect(mobileBadgeBox).not.toBeNull();
  expect(mobileBadgeBox!.y).toBeGreaterThan(mobileHeaderBox!.y + mobileHeaderBox!.height);
});

test("mobile carousels keep clear side gutters", async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.waitForTimeout(300);

    const boxes = await page.evaluate(() => {
      const firstBox = (selector: string) => {
        const node = document.querySelector(selector);
        if (!node) return null;
        const rect = node.getBoundingClientRect();
        return { left: Math.round(rect.left), right: Math.round(rect.right) };
      };
      return {
        hero: firstBox('#beranda [aria-roledescription="slide"]'),
        program: firstBox('#program [aria-roledescription="slide"]'),
        donation: firstBox('#donasi [aria-roledescription="slide"]'),
      };
    });

    for (const [name, box] of Object.entries(boxes)) {
      expect(box, `${name} at ${width}px`).not.toBeNull();
      expect(box!.left, `${name} left at ${width}px`).toBeGreaterThanOrEqual(16);
      expect(box!.right, `${name} right at ${width}px`).toBeLessThanOrEqual(width - 16);
    }
  }
});

test("mobile menu works and closes on navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.getByRole("button", { name: "Buka menu" });
  await toggle.click();
  const dialog = page.getByRole("dialog", { name: "Menu navigasi" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Tutup menu" })).toBeVisible();

  await dialog.getByRole("link", { name: "Blog" }).click();
  await expect(page).toHaveURL(/#blog/);
  await expect(dialog).toBeHidden();
});

test("404 page offers recovery links", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const response = await page.goto("/halaman-tidak-ada");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Halaman tidak ditemukan" })).toBeVisible();
  await page.getByRole("link", { name: "Kembali ke Beranda", exact: true }).click();
  await expect(page).toHaveURL(/\/#beranda$/);
});

test("every control has a real destination or behavior", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/");

  const audit = await page.evaluate(() => {
    const badLinks: string[] = [];
    const badButtons: string[] = [];

    for (const link of Array.from(document.querySelectorAll("a[href]"))) {
      const href = link.getAttribute("href") ?? "";
      const label = (link.getAttribute("aria-label") || link.textContent || "").trim();
      const url = new URL(href, window.location.origin);
      if (!label) badLinks.push(`tanpa nama: ${href}`);
      if (url.origin !== window.location.origin) continue;
      if (url.pathname === "/" && url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (!document.getElementById(id)) badLinks.push(`target tidak ada: ${href}`);
      } else if (url.pathname === "/under-construction") {
        if (!url.searchParams.get("page")) badLinks.push(`page kosong: ${href}`);
      } else if (url.pathname !== "/") {
        badLinks.push(`rute tidak dikenal: ${href}`);
      }
    }

    for (const button of Array.from(document.querySelectorAll("button"))) {
      const label = (button.getAttribute("aria-label") || button.textContent || "").trim();
      if (!label) badButtons.push("tombol tanpa nama");
      if (button.type !== "button" && button.type !== "submit") {
        badButtons.push(`tipe tombol tidak terduga: ${button.type}`);
      }
    }

    return {
      badLinks,
      badButtons,
      links: document.querySelectorAll("a[href]").length,
      buttons: document.querySelectorAll("button").length,
    };
  });

  expect(audit.badLinks).toEqual([]);
  expect(audit.badButtons).toEqual([]);
  expect(audit.links).toBeGreaterThan(10);
  expect(audit.buttons).toBeGreaterThan(5);

  await page.getByRole("link", { name: "Kebijakan Privasi" }).first().click();
  await expect(page).toHaveURL(/under-construction\?page=Kebijakan/);
  await page.getByRole("link", { name: "Kembali ke Beranda", exact: true }).click();
  await expect(page).toHaveURL(/\/#beranda$/);
});

test("keyboard-only navigation reaches, activates, and escapes controls", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const skipLink = page.getByRole("link", { name: "Lewati ke konten utama" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  const focusStyle = await skipLink.evaluate((node) => {
    const style = getComputedStyle(node);
    return { style: style.outlineStyle, width: style.outlineWidth };
  });
  expect(focusStyle.style).not.toBe("none");
  expect(parseFloat(focusStyle.width)).toBeGreaterThanOrEqual(2);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#konten$/);

  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Buka menu" });
  for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Menu navigasi" });
  const firstMenuLink = dialog.getByRole("link").first();
  await expect(dialog).toBeVisible();
  await expect(firstMenuLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(toggle).toBeFocused();

  await page.keyboard.press("Space");
  await expect(firstMenuLink).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("link").nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#tentang$/);
  await expect(dialog).toBeHidden();
});

test("accordion and carousels work with keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/");

  const question = page
    .locator("#faq")
    .getByRole("button", { name: "Bagaimana donasi saya disalurkan?" });
  await question.focus();
  await page.keyboard.press("Space");
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Space");
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "false");

  const live = page.locator('#program [aria-live="polite"]');
  const next = page.getByRole("button", { name: "Program berikutnya" }).first();
  const prev = page.getByRole("button", { name: "Program sebelumnya" }).first();
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(live).toContainText("Program 2 dari 4");
  await prev.focus();
  await page.keyboard.press("Space");
  await expect(live).toContainText("Program 1 dari 4");

  const heroNext = page.getByRole("button", { name: "Slide hero berikutnya" });
  await heroNext.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator('#beranda [aria-live="polite"]')).toContainText("Slide 2 dari 3");

  const campaignNext = page.getByRole("button", { name: "Kampanye berikutnya" });
  await campaignNext.focus();
  await page.keyboard.press("Space");
  await expect(page.locator('#donasi [aria-live="polite"]')).toContainText("Kampanye 2 dari 3");

  const principleNext = page.getByRole("button", { name: "Prinsip berikutnya" });
  await principleNext.focus();
  const principleFocusStyle = await principleNext.evaluate((node) => {
    const style = getComputedStyle(node);
    return { style: style.outlineStyle, width: style.outlineWidth };
  });
  expect(principleFocusStyle.style).not.toBe("none");
  expect(parseFloat(principleFocusStyle.width)).toBeGreaterThanOrEqual(2);
  await page.keyboard.press("Enter");
  await expect(page.locator('#prinsip article[aria-live="polite"]')).toContainText("Terverifikasi");
});

test("donation section is clearly labeled as sample data", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const donation = page.locator("#donasi");
  await donation.scrollIntoViewIfNeeded();
  await expect(
    donation.getByRole("heading", { name: "Ajakan Donasi yang Sedang Dibuka" })
  ).toBeVisible();
  await expect(donation.getByText("Data contoh", { exact: true })).toBeVisible();
  await expect(donation.getByText(/contoh untuk pratinjau tampilan/)).toBeVisible();
  await expect(
    donation.getByRole("img", { name: /Ilustrasi pekerja membangun dinding bata/ })
  ).toBeVisible();
  await expect(
    donation.getByRole("img", { name: /Ilustrasi guru mendampingi siswa madrasah/ })
  ).toBeVisible();
  await expect(
    donation.getByRole("img", { name: /Ilustrasi relawan mengemas bantuan makanan/ })
  ).toBeVisible();
  await expect(donation.getByText("Foto contoh", { exact: true })).toHaveCount(3);
  expect(await donation.getByText("Menunggu data resmi").count()).toBeGreaterThanOrEqual(6);

  const sectionText = (await donation.textContent()) ?? "";
  expect(sectionText).not.toMatch(/Rp\b|\d+\s*%/i);

  const live = donation.locator('[aria-live="polite"]');
  await expect(live).toContainText("Kampanye 1 dari 3: Pembangunan Asrama Pesantren");
  await donation.getByRole("button", { name: "Kampanye berikutnya" }).click();
  await expect(live).toContainText("Kampanye 2 dari 3: Kelas Madrasah yang Layak");
  await donation.getByRole("button", { name: "Kampanye sebelumnya" }).click();
  await expect(live).toContainText("Kampanye 1 dari 3: Pembangunan Asrama Pesantren");

  await donation.getByRole("link", { name: "Tanyakan Donasi" }).first().click();
  await expect(page).toHaveURL(/under-construction\?page=Donasi/);
  await expect(
    page.getByRole("heading", { name: /Pembangunan Asrama Pesantren segera hadir/ })
  ).toBeVisible();
});

test("scrollbar indicator is hidden while page scrolling still works", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");

  const scrollbarStyles = await page.evaluate(() => ({
    root: getComputedStyle(document.documentElement).scrollbarWidth,
    body: getComputedStyle(document.body).scrollbarWidth,
  }));
  expect(scrollbarStyles.root).toBe("none");
  expect(scrollbarStyles.body).toBe("none");

  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeGreaterThan(720);

  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForFunction(() => window.scrollY > 400);
});

for (const viewport of viewports) {
  test(`home has no horizontal overflow at ${viewport.name}px`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");
    await page.waitForTimeout(300);
    // scroll through page to trigger reveals and catch overflow in lower sections
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.7;
      for (let y = 0; y < document.documentElement.scrollHeight + step; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(300);
    await assertNoHorizontalOverflow(page);
  });
}
