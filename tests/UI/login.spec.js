const { test, expect } = require("../../fixtures/baseFixture");
const users = require("../../test-data/users.json");

test.describe("Organization Login Tests", () => {
  test("valid organization user can attempt login", async ({
    page,
    loginPage,
  }) => {
    await loginPage.login(
      users.validOrgUser.email,
      users.validOrgUser.password,
    );

    await expect(page).toHaveURL(
      /project-analysis|dashboard|workspace|organization/,
    );
  });

  test("invalid email should show validation message", async ({
    page,
    loginPage,
  }) => {
    await loginPage.login(
      users.invalidOrgUser.email,
      users.invalidOrgUser.password,
    );

    const emailInput = page.getByPlaceholder("name@company.com");

    const validationMessage = await emailInput.evaluate(
      (el) => el.validationMessage,
    );

    expect(validationMessage).toContain("@");
  });
});
