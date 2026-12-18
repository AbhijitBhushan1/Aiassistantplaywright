import { test as base } from '@playwright/test';
import LoginPage from '../pages/loginPage';

const accounts: { u: string; p: string }[] = JSON.parse(process.env.ACCOUNTS || '[]');

export const test = base.extend<
  { cleanup: (fn: () => Promise<void>) => void },
  { workerStorageState: string }
>({
  storageState: ({ workerStorageState }, use) => use(workerStorageState),

  workerStorageState: [async ({ browser }, use, workerInfo) => {
    const shard = workerInfo.config.shard?.current ?? 1;
    // Spread accounts across workers to avoid session collisions
    const accountIndex = (shard - 1 + workerInfo.parallelIndex) % accounts.length;
    const account = accounts[accountIndex];

    if (!account) {
      throw new Error(`No account found for shard ${shard}, worker ${workerInfo.parallelIndex}`);
    }

    const authFile = `auth-state/shard${shard}-worker${workerInfo.parallelIndex}.json`;
    const context = await browser.newContext({ storageState: undefined });

    try {
      const page = await context.newPage();
      await page.goto(process.env.BASE_URL!);

      const loginPage = new LoginPage(page);
      await loginPage.click_login_button();
      await loginPage.emailAddress(account.u);
      await loginPage.password(account.p);
      await loginPage.login();
      await page.waitForURL(/route=account\/account/);

      await context.storageState({ path: authFile });
    } finally {
      await context.close();
    }

    await use(authFile);
  }, { scope: 'worker' }],

  cleanup: async ({}, use) => {
    const tasks: (() => Promise<void>)[] = [];
    await use(fn => { tasks.push(fn); });
    for (const t of tasks.reverse()) {
      await t().catch(e => console.warn('Cleanup failed:', e));
    }
  },
});

export { expect } from '@playwright/test';
