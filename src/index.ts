import { syncFeeds } from "./sync";

const REPO_URL = "https://github.com/prdai/rssbot";

export default {
  fetch: () => Response.redirect(REPO_URL, 302),
  scheduled: async (
    controller: ScheduledController,
    env: Env,
    _ctx: ExecutionContext,
  ) => {
    console.warn(`RSS sync triggered by ${controller.cron}`);
    await syncFeeds(env);
  },
};
