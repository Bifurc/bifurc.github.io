# Privacy Policy

Last updated: December 19, 2026

This policy covers the Bifurc desktop app, its engine and command-line tool (version 0.4.0 and later), the Bifurc Companion browser extension, and this website. Bifurc is free to use, with no accounts, organizations or payments. It is developed by Harshal Kudale ("we", "us").

## The short version

- Your workspaces, requests, mocks, captured traffic, certificates and secrets stay on your computer.
- Bifurc has **no analytics, telemetry or crash reporting**. It sends nothing about you or what you do with it. Crash reports stay in Bifurc's data directory on your device, for you to attach to an issue if you want.
- This website has no analytics, no tracking and no cookie banner, because it sets no tracking cookies.
- From version 0.5.0, Bifurc looks once a day for a newer version. That request carries its version number and nothing else, and you can switch it off.
- Signing in to GitHub is optional. It is only needed to sync a workspace with a repository you own or to import one shared with you, and your GitHub token never leaves your device except to talk to GitHub.
- Bifurc runs no server that holds your data. Workspaces stay on your device and in your own GitHub repositories.
- We do not sell your data, show ads, or build a profile of you.

## Data that stays on your device

Bifurc is a local-first application. Everything you create or capture with it is stored in files on your device, including:

- Application settings and preferences
- Workspaces: requests, mocks, mappings, proxy rules, environments and health checks
- Vaults, encrypted with a passphrase only you know
- Captured network traffic, including request and response headers and bodies
- Certificates and private keys generated for HTTPS interception
- Git history of your workspaces

We do not operate servers that receive, store or back up any of this. Network traffic you route through Bifurc's proxies is processed on your device and is not sent to us.

## Checking for updates

From version 0.5.0, once you have accepted the Terms of Use and this policy, the engine looks once a day for a newer version of Bifurc. It downloads a small public file that lists the released versions, `stable.json`, from the newest release on GitHub.

- The request carries the Bifurc version and nothing else: no install ID, no account, nothing about your workspaces. As with any request over the internet, GitHub necessarily sees the IP address it arrives from.
- Bifurc only tells you that a newer version exists and how to get it. It does not download or install anything on its own.
- To switch it off, open **Settings → About → Updates** and turn off **Check for updates automatically**, or set the environment variable `BIFURC_UPDATE_CHECK=0` before starting Bifurc. **Check now** still works when you ask.

## Earlier releases

Bifurc 0.7.0 and earlier sent anonymous usage analytics to PostHog, as described in the earlier versions of this policy. Releases after 0.7.0 send none. If you still run an earlier release, update it, or turn off **Settings → Usage analytics**, or set the environment variable `BIFURC_TELEMETRY=0` before starting it.

## GitHub sign-in and workspace sync

Signing in is optional. Workspaces work fully offline as plain files with local git history.

If you choose to sign in to GitHub to sync a workspace:

- Sign-in uses GitHub's device flow: Bifurc shows a code, you enter it on github.com, and GitHub issues an access token to the app on your device. We never see your GitHub password.
- Bifurc requests the `repo` permission, which it uses to list repositories you own, create a repository for a workspace, and push and pull workspace files.
- Bifurc stores the token together with your GitHub user ID, username, display name and avatar URL in a file on your device. On Windows the token is encrypted to your Windows user account; on other platforms the file is readable only by your user.
- The token is sent only to GitHub. It is never sent to us, and it is never written into a workspace repository.
- When you publish or sync, your workspace files are sent to the GitHub repository you chose. What happens to them there is governed by [GitHub's privacy statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) and by who you give access to the repository. Vaults are synced only in their encrypted form.
- Signing out in **Settings → Accounts** removes the token and the account from your device. You can also revoke Bifurc's access from your GitHub settings at any time.

### Importing a workspace

You can import any Bifurc workspace repository that your GitHub account owns or was added to as a collaborator, with the access GitHub gives you (write or read-only). Bifurc talks only to GitHub for this, using your token. Nothing about it is sent to us.

Git operations run on your device using the git you have installed.

## HTTPS certificates

When you enable HTTPS interception, Bifurc generates a root certificate and private key on your device, or uses ones you import. They are used only by the local proxy. They are never sent to us.

## Browser extension

The Bifurc Companion extension talks to the Bifurc app running on your own device. Traffic it captures is handed to the local app and is not sent to us.

When the extension routes a page's HTTPS request through the local app (from extension 1.1.0 with Bifurc 0.6.2), the browser no longer adds or stores that request's cookies itself, so the extension does it with the browser's cookies permission. It reads the cookies for that request's address, following the page's own credentials and same-origin rules, and passes them to the local app as part of the request. It then saves any cookies the answer sets back into the browser. This keeps sites you are signed in to working while you debug them. Cookies only go to the Bifurc app on your own computer. They are never sent to us or any other server, and the extension does not keep, log or use them for anything else.

## Updates from the Microsoft Store

If you installed Bifurc from the Microsoft Store, updates are delivered by the Store under Microsoft's terms.

## This website

- If you use the contact form, the name, email address and message you enter are sent to our own mail-sending service, which delivers them to us by email. We use them only to reply.
- Our hosting provider may keep standard request logs (such as IP address and user agent) to operate and protect the service.
- The website uses no analytics and sets no tracking or advertising cookies.

## Third parties

| Service | What it receives | When |
| --- | --- | --- |
| GitHub | Your sign-in, and the workspace files you sync | Only if you sign in or load this website |
| Microsoft Store | Install and update activity | Only if you install from the Store |
| Our contact mail service | Contact form submissions | Only if you send the form |
| YouTube (Google) | Standard request data, such as IP address and user agent | Only if you open a documentation page that has a demo video |

Each operates under its own privacy policy.

## Data sharing

We do not collect usage data, so there is none to sell, rent or share. The little we receive (contact form messages) is disclosed only if required by law.

## Security

Because your data lives on your device, its security depends on the security of that device. You are responsible for protecting your computer, your vault passphrases, and the repositories you sync to.

## Children

Bifurc is a developer tool and is not directed at children. We do not knowingly collect personal information from anyone under 13 (or under 16 in the European Economic Area and the United Kingdom). The desktop app has no accounts or sign-up, so the only personal information we could receive is what someone chooses to type into the contact form. If you believe a child has sent us personal information, tell us through the contact form and we will delete it.

## Changes to this policy

We may update this policy. The date at the top shows the latest revision. If a change affects what leaves your device, we will say so prominently on this page and in the release notes.

## Contact

Harshal Kudale

Use the [contact form](/contact), or open an issue on [GitHub](https://github.com/Bifurc/bifurc/issues). There is no email address.
