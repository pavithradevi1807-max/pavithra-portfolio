# LinkedIn portfolio sync setup

The portfolio reads `/linkedin-posts.json`. GitHub Actions refreshes it twice daily and commits changes so the connected Vercel project can redeploy.

## 1. Create an RSS feed for your public LinkedIn activity

LinkedIn does not provide a generally available permission for ordinary apps to read a member's full post history. The member-post read permission is restricted to selected developers. This workflow therefore expects an RSS feed URL from a provider that can access your public activity. Check that provider's current free-tier limits and terms before relying on it.

Use your public profile activity/posts URL in the RSS provider. Copy the resulting RSS/XML feed URL. Do not paste LinkedIn passwords, session cookies, or browser tokens into GitHub.

## 2. Add the feed URL as a GitHub secret

1. Open this repository on GitHub.
2. Go to **Settings → Secrets and variables → Actions**.
3. Choose **New repository secret**.
4. Name it exactly `LINKEDIN_RSS_URL`.
5. Paste the RSS feed URL as the secret value and save.

## 3. Allow workflow write access

Open **Settings → Actions → General → Workflow permissions** and select **Read and write permissions**, then save. The workflow needs this permission to commit the refreshed JSON file.

## 4. Run the first sync

1. Open the **Actions** tab.
2. Select **Sync LinkedIn posts**.
3. Click **Run workflow** and confirm.
4. Open the run and inspect the logs.
5. When successful, check `public/linkedin-posts.json` for imported posts.

The workflow also runs at 03:17 and 15:17 UTC (08:47 and 20:47 India time).

## Notes

- The feed must be public/reachable from GitHub-hosted runners.
- The importer keeps up to 30 posts, de-duplicates by post URL, and assigns simple keyword-based categories/tags.
- RSS providers can stop working if LinkedIn changes its public pages or blocks automated access. This is not an official LinkedIn integration.
- If no feed URL is configured, the scheduled workflow will fail with a clear missing-secret message.
- The portfolio's Latest Updates section remains hidden behind an empty-state message until posts are imported.
