const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { RegisterPage } = require('../pages/RegisterPage');
const { PostAdPage } = require('../pages/PostAdPage');

exports.test = base.test.extend({
  loginPage: async ({ page }, use) => await use(new LoginPage(page)),
  registerPage: async ({ page }, use) => await use(new RegisterPage(page)),
  postAdPage: async ({ page }, use) => await use(new PostAdPage(page)),
});
exports.expect = base.expect;