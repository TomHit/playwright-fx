const { authEndpoints } = require("../endpoints/authEndpoints");

class AuthApiClient {
  constructor(request, baseURL) {
    this.request = request;
    this.baseURL = baseURL;
  }

  async orgLogin(email, password) {
    const response = await this.request.post(
      `${this.baseURL}${authEndpoints.orgLogin}`,
      {
        data: {
          email,
          password,
        },
      },
    );

    return response;
  }
}

module.exports = { AuthApiClient };
