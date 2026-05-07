const { expect } = require("@playwright/test");

class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = page.getByPlaceholder("name@company.com");
    this.passwordInput = page.getByPlaceholder("Enter your password");
    this.loginButton = page.getByRole("button", {
      name: "Continue to Organization Workspace",
    });
  }

  async openOrganizationLoginPage() {
    await this.page.goto("/login/organization");
  }

  async login(email, password) {
    await this.usernameInput.waitFor();
    await this.usernameInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.page).toHaveURL(
      /project-analysis|dashboard|home|workspace/,
    );
  }

  async verifyStillOnLoginPage() {
    await expect(this.page).toHaveURL(/login\/organization/);
  }
}

module.exports = { LoginPage };
