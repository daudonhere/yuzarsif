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

  // Desktop nav anchor
  await page.getByRole("link", { name: "Program" }).first().click();
  await expect(page).toHaveURL(/#program/);
  await expect(page.locator("#program")).toBeVisible();

  // Pillars tabs
  await page.getByRole("link", { name: "Pilar" }).first().click();
  await expect(page.locator("#pilar")).toBeVisible();
  const pilar = page.locator("#pilar");
  await pilar.getByRole("tab", { name: "Memajukan Madrasah" }).click();
  await expect(pilar.getByText("Mendukung guru, kurikulum, buku, dan sarana kelas")).toBeVisible();
  await pilar.getByRole("tab", { name: "Merawat Anak Panti Asuhan" }).click();
  await expect(pilar.getByText("Memenuhi kebutuhan pangan, pendidikan, kesehatan dasar")).toBeVisible();

  // Focus section
  const fokus = page.locator("#fokus");
  await expect(fokus.getByText("Dampak yang Kita Tumbuhkan Bersama")).toBeVisible();
  await expect(fokus.getByText("Pesantren").first()).toBeVisible();
  await expect(fokus.getByText("Madrasah").first()).toBeVisible();
  await expect(fokus.getByText("Panti Asuhan").first()).toBeVisible();

  // Programs carousel
  const next = page.getByRole("button", { name: "Program berikutnya" }).first();
  const prev = page.getByRole("button", { name: "Program sebelumnya" }).first();
  const live = page.locator("#program [aria-live=\"polite\"]");
  await next.click();
  await expect(live).toContainText("Program 2 dari 4");
  await prev.click();
  await expect(live).toContainText("Program 1 dari 4");

  // Principles carousel
  const prinsip = page.locator("#amanah");
  await expect(prinsip.locator('article[aria-live="polite"]')).toContainText("Transparan");
  await prinsip.getByRole("button", { name: "Prinsip berikutnya" }).click();
  await expect(prinsip.locator('article[aria-live="polite"]')).toContainText("Terverifikasi");

  // FAQ
  const faq = page.locator("#faq");
  await faq.scrollIntoViewIfNeeded();
  const firstQuestion = faq.getByRole("button", { name: "Bagaimana donasi saya disalurkan?" });
  await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
  const secondQuestion = faq.getByRole("button", { name: "Bisakah saya berdonasi khusus untuk pembangunan pesantren?" });
  await secondQuestion.click();
  await expect(faq.getByText("Sampaikan tujuan donasi Anda saat menghubungi pengurus")).toBeVisible();
  await expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
  await secondQuestion.click();
  await expect(secondQuestion).toHaveAttribute("aria-expanded", "false");

  // Under construction navigation
  await page.locator("header").getByRole("link", { name: "Donasi Sekarang" }).click();
  await expect(page).toHaveURL(/under-construction\?page=/);
  await expect(page.getByRole("heading", { name: /segera hadir/i })).toBeVisible();
  await expect(page.getByText(/sedang merapikan konten/i)).toBeVisible();
  await page.getByRole("link", { name: "Kembali ke Beranda", exact: true }).click();
  await expect(page).toHaveURL(/\/#beranda$/);

  await assertNoHorizontalOverflow(page);
});

test("mobile menu works and closes on navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.getByRole("button", { name: "Buka menu" });
  await toggle.click();
  const dialog = page.getByRole("dialog", { name: "Menu navigasi" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Tutup menu" })).toBeVisible();

  await dialog.getByRole("link", { name: "Kabar" }).click();
  await expect(page).toHaveURL(/#kabar/);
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
