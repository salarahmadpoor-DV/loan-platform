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

        if (pathname === "/api/users/me/workspace") {
          await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify({
              availableWorkspaces: ["provider"],
              preferredWorkspace: "provider",
              lastWorkspace: "provider",
              resolvedWorkspace: "provider",
            }),
          });

          return;
        }

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: "{}",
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
    await expect(page.locator("#workspace-nav")).toBeVisible();

    const viewportWidth = page.viewportSize()!.width;
    await expect.poll(async () => {
      const bounds = await drawer.boundingBox();
      return bounds ? bounds.x + bounds.width : 0;
    }).toBeGreaterThanOrEqual(viewportWidth - 2);

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
  });
});
