# GitHub username migration

The account remains `Afek-Sulimani`, with the correct display name Afek Sol. A public lookup did not find `Afek-Sol`; only the authenticated username-change screen can confirm availability. Do not create a second account.

## Current limitation

The available browser opens the official account settings URL at a sign-in screen. The authenticated CLI can manage the portfolio repository and Pages, but it does not expose an official account-username rename operation. Account-wide GitHub App integrations could not be fully enumerated with the current credential. Complete the owner-authenticated step before changing this repository’s working origin.

## Review before changing the account

GitHub documents that repository references usually redirect, but old profile URLs do not. Repository redirects can be overridden if someone claims the old username and matching repository name. GitHub Pages must not be assumed to redirect. Review app integrations, deploy keys, webhooks, external deployments, CODEOWNERS, gists, local remotes, and commit-email attribution. Do not change existing repository visibility or historical authorship.

## Account-owner steps

1. Sign in at https://github.com/settings/admin with the existing account.
2. Choose **Change username**, enter `Afek-Sol`, and let GitHub validate availability. Review the displayed warnings before confirming. If unavailable, stop and choose no alternative without the owner’s preference.
3. After the account rename succeeds, rename the existing portfolio repository to `afek-sol.github.io`. Keep its history and GitHub Actions Pages configuration.
4. Update the verified GitHub/profile/repository/origin fields in `src/data/profile.ts`; update verified project destinations if necessary. Keep the existing LinkedIn URL and email unless independently changed.
5. Update this checkout’s remote to the new verified repository URL. Inspect other affected local remotes individually; avoid unrelated repositories.
6. Regenerate the social image and resume compatibility files, build, check links/content, run Playwright, and deploy. Robots, sitemap, canonical and Open Graph URLs derive from the centralized origin.
7. Verify the new profile, website, all routes, public project links, downloads, and contact destinations without authentication. Update external links such as LinkedIn manually. Check commit-email attribution for future commits without rewriting old authors.

Until these steps succeed, keep serving the working website at https://afek-sulimani.github.io/ under the correct personal display name.

Official references: [Username changes](https://docs.github.com/en/account-and-profile/concepts/username-changes) and [Changing your username](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/changing-your-username).
