const { chromium, request } = require("@playwright/test");
const { loginByApi } = require("./utils/authHelper");

module.exports = async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const baseURL = process.env.BASE_URL_QA || "http://localhost:3000";

  // ✅ API context (FIXED)
  const apiContext = await request.newContext();

  // 🔥 API login
  const loginBody = await loginByApi(apiContext, baseURL);

  // 🔥 Inject session BEFORE page load
  await page.addInitScript((data) => {
    localStorage.setItem("org_user", JSON.stringify(data.user));
    localStorage.setItem("organization", JSON.stringify(data.organization));
  }, loginBody);

  // ✅ Go directly to app (no UI click)
  await page.goto(`${baseURL}/project-analysis`);

  // 🔥 Save session
  await context.storageState({ path: "storageState.json" });

  await browser.close();
};
