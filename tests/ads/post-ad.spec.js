const { test, expect } = require('../../fixtures/fixtures');
const vehicles = require('../../test-data/vehicles.json');
const { adTitle } = require('../../utils/dataGenerator');

test('logged-in user can post a car ad', async ({ page, postAdPage }) => {
  const title = adTitle();
  await postAdPage.goto();
  await postAdPage.fillAd({ ...vehicles.validCar, title });
  await postAdPage.submit();

  await page.goto('/my-ads');
  await expect(page.getByText(title)).toBeVisible();
});