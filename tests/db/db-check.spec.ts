import { test, expect } from '@playwright/test';
import { db } from '../../utils/dbClient';
import { RowDataPacket } from 'mysql2';

test.afterAll(async () => {
  await db.close();
});

test('Verify MySQL connection and admin user in opencart_fresh', async () => {
  const adminUser = await db.getSingleRow<RowDataPacket>(
    'SELECT username, status FROM oc_user WHERE username = ?',
    ['admin']
  );

  expect(adminUser).not.toBeNull();
  expect(adminUser?.username).toBe('admin');
  expect(adminUser?.status).toBe(1);
});