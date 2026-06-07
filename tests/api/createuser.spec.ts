import { test, expect } from '@playwright/test';

test('Create User', async ({ request }) => {

  const response = await request.post(
    'https://reqres.in/api/users',
    {
      data: {
        name: 'Vivek',
        job: 'QA'
      }
    }
  );

  expect(response.status()).toBe(201);
});