const { AuthApiClient } = require("../api/clients/AuthApiClient");
const users = require("../test-data/users.json");

async function loginByApi(request, baseURL) {
  const authApi = new AuthApiClient(request, baseURL);

  const response = await authApi.orgLogin(
    users.validOrgUser.email,
    users.validOrgUser.password,
  );

  if (response.status() !== 200) {
    throw new Error(`API login failed with status ${response.status()}`);
  }

  const body = await response.json();

  return body;
}

module.exports = { loginByApi };
