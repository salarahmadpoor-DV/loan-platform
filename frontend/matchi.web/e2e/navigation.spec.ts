import { expect, test } from "@playwright/test";

test.describe("mobile public navigation", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("opens the public drawer against the physical right edge and closes it", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.addInitScript(() => localStorage.setItem("matchi.locale", "fa-IR"));

    await page.goto("/");
    const menuButton = page.locator('button[aria-controls][aria-expanded="false"]').first();
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const drawer = page.locator(".MuiDrawer-paper").last();
    await expect(drawer).toBeVisible();

    const viewportWidth = page.viewportSize()!.width;
    const drawerStyles = await drawer.evaluate((el) => {
  const style = window.getComputedStyle(el);

  return {
    inlineStyle: el.getAttribute("style"),
    inlineLeft: (el as HTMLElement).style.left,
    inlineRight: (el as HTMLElement).style.right,
    computedLeft: style.left,
    computedRight: style.right,
    transform: style.transform,
    direction: style.direction,
    width: style.width,
    cssText: style.cssText,
  };
});

console.log("[DRAWER STYLE DETAILS]", drawerStyles);
    await expect.poll(async () => {
      const bounds = await drawer.boundingBox();
      return bounds ? bounds.x + bounds.width : 0;
    }).toBeGreaterThanOrEqual(viewportWidth - 2);

    const drawerBounds = await drawer.boundingBox();
    expect(drawerBounds).not.toBeNull();
    expect(drawerBounds!.x).toBeGreaterThan(0);

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();

    await menuButton.click();
    await expect(drawer).toBeVisible();
    await page.locator(".MuiBackdrop-root").last().click({ position: { x: 8, y: 8 } });
    await expect(drawer).toBeHidden();

    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
    expect(pageErrors).toEqual([]);
  });
});

test("desktop homepage does not show the mobile drawer", async ({ page }) => {
  await page.setViewportSize({ width: 1365, height: 900 });
  await page.goto("/");
  await expect(page.locator(".MuiDrawer-paper:visible")).toHaveCount(0);
  await expect(page.getByRole("navigation").first()).toBeVisible();
});

test.describe("mobile authenticated workspace navigation", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("opens the provider workspace drawer on the right edge", async ({ page }) => {
    await page.addInitScript(() => {
      const payload = {
        sub: "1",
        mobile: "09120000000",
        roles: ["PROVIDER"],
        exp: 4102444800,
      };
      const encoded = btoa(JSON.stringify(payload))
        .replace(/=/g, "")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
      localStorage.setItem("matchi.accessToken", `e30.${encoded}.e2e-test-signature`);
      localStorage.setItem("matchi.locale", "fa-IR");
    });

    // Match only backend API paths. Source modules may also contain "/api/"
    // in their path (for example /src/shared/api/httpClient.ts).
 await page.route(
  (url) => url.pathname.startsWith("/api/"),
  async (route) => {
    const pathname = new URL(route.request().url()).pathname;

    const responses: Record<string, unknown> = {
      "/api/users/me/workspace": {
        availableWorkspaces: ["provider"],
        preferredWorkspace: "provider",
        lastWorkspace: "provider",
        resolvedWorkspace: "provider",
      },

      "/api/providers/me": {},

      "/api/provider/requests": [],
      "/api/provider/proposals": [],
      "/api/provider/deals": [],
      "/api/provider/executions": [],
      "/api/providers/me/invitations": [],
    };

    if (!(pathname in responses)) {
      await route.fulfill({
        status: 404,
        contentType: "application/json",
        body: JSON.stringify({ message: "Unmocked API endpoint" }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(responses[pathname]),
    });
  }
);

    await page.goto("/provider/dashboard");
    await expect(page).toHaveURL(/\/provider\/dashboard\/?$/);
    const menuButton = page.locator('button[aria-controls="workspace-nav"]');
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const drawer = page.locator(".MuiDrawer-paper").last();
    await expect(drawer).toBeVisible();
    const drawerDebug = await drawer.evaluate((element) => {
  const style = window.getComputedStyle(element);
  const rect = element.getBoundingClientRect();
  const parent = element.parentElement;

  return {
    className: element.className,
    rect: {
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      right: rect.right,
    },
    position: style.position,
    transform: style.transform,
    left: style.left,
    right: style.right,
    direction: style.direction,
    parentClass: parent?.className,
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
  };
});

console.log("[DRAWER DEBUG]", drawerDebug);

await expect(page.locator("#workspace-nav")).toBeVisible();

// فقط برای بررسی استایل بعد از پایان انیمیشن Drawer
await page.waitForTimeout(500);

const drawerStyleDetails = await drawer.evaluate((el) => {
  const paper = el as HTMLElement;
  const style = window.getComputedStyle(paper);
  const parent = paper.parentElement;

  return {
    inlineStyle: paper.getAttribute("style"),
    inlineLeft: paper.style.left,
    inlineRight: paper.style.right,
    computedLeft: style.left,
    computedRight: style.right,
    transform: style.transform,
    direction: style.direction,
    width: style.width,
    parentDirection: parent
      ? window.getComputedStyle(parent).direction
      : null,
  };
});

console.log("[DRAWER STYLE DETAILS]", drawerStyleDetails);

const viewportWidth = page.viewportSize()!.width;
    await expect.poll(async () => {
      const bounds = await drawer.boundingBox();
      return bounds ? bounds.x + bounds.width : 0;
    }).toBeGreaterThanOrEqual(viewportWidth - 2);

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
  });
});
