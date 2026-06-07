import { test, expect } from '@playwright/test';

test('Unauthorized API', async ({ request }) => {

  const response = await request.get(
    'https://reqres.in/api/unknown/999'
  );

  expect(response.status()).toBe(404);
});