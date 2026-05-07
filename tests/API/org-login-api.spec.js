const { test, expect } = require("@playwright/test");
const { AuthApiClient } = require("../../api/clients/AuthApiClient");
const users = require("../../test-data/users.json");

test.describe("Organization Login API Tests", () => {
  test("valid org login should return success", async ({ request }) => {
    const baseURL = process.env.BASE_URL_QA;

    const authApi = new AuthApiClient(request, baseURL);

    const response = await authApi.orgLogin(
      users.validOrgUser.email,
      users.validOrgUser.password,
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.ok).toBe(true);
    expect(body.user.email).toBe(users.validOrgUser.email);
    expect(body.organization).toBeTruthy();
  });

  test("invalid org login should fail", async ({ request }) => {
    const baseURL = process.env.BASE_URL_QA;

    const authApi = new AuthApiClient(request, baseURL);

    const response = await authApi.orgLogin("", "wrongpass");

    expect([400, 401, 403]).toContain(response.status());
  });
});
