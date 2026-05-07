const { test, expect } = require("@playwright/test");

test("logged-in user can access project analysis using saved session", async ({
  page,
}) => {
  await page.goto("/project-analysis");

  // 1. Should not redirect back to login
  await expect(page).not.toHaveURL(/login/);

  // 2. Should be on protected page
  await expect(page).toHaveURL(/project-analysis|workspace/);

  // 3. Verify session data exists in browser storage
  const orgUser = await page.evaluate(() => localStorage.getItem("org_user"));
  const organization = await page.evaluate(() =>
    localStorage.getItem("organization"),
  );

  expect(orgUser).toBeTruthy();
  expect(organization).toBeTruthy();

  // 4. Verify authenticated page content
  await expect(
    page.getByText(/project analysis|workspace|generate tests/i),
  ).toBeVisible();
});
