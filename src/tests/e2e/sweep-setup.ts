import { chromium, type FullConfig } from '@playwright/test';
import { globalSetup, joinAsFirstGm } from 'foundry-test';

// A run that dies mid-spec skips its afterEach, so sweep its `__e2e_` leftovers before this one.
export default async function sweepSetup(config: FullConfig): Promise<void> {
  await globalSetup(config);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ baseURL: config.projects[0].use.baseURL, viewport: { width: 1440, height: 900 } });
    await joinAsFirstGm(page);
    const swept = await page.evaluate(async () => {
      const messages = game.messages.contents.filter((m: any) => /__e2e_/.test(`${m.content} ${m.flavor}`)).map((m: any) => m.id);
      const named = (collection: any) => collection.contents.filter((d: any) => d.name.startsWith('__e2e_')).map((d: any) => d.id);
      const users = named(game.users);
      const items = named(game.items);
      if (messages.length) await game.messages.documentClass.deleteDocuments(messages);
      if (users.length) await game.users.documentClass.deleteDocuments(users);
      if (items.length) await game.items.documentClass.deleteDocuments(items);
      return { messages: messages.length, users: users.length, items: items.length };
    });
    if (swept.messages || swept.users || swept.items) {
      console.log(`[e2e] swept leftover __e2e_ documents: ${swept.messages} message(s), ${swept.users} user(s), ${swept.items} item(s).`);
    }
  } finally {
    await browser.close();
  }
}
