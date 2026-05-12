####  Accelerating E2E Testing for SharePoint and Web Apps with Playwright and Cursor

---

> **Video correction:** In “Playwright Test Results & Report,” open **`playwright-report`** (HTML report)—**not `test-results`**. **`test-results`** may still appear in this repo for traces/attachments, but **`playwright-report`** is where the reporter output lives. This repo **includes a `playwright-report` folder on GitHub** so you can browse it in the file tree and open **`playwright-report/index.html`** locally after cloning. Sorry for any confusion—that was **my mistake** in the video.

---

🚀 This project is a Playwright-based end-to-end testing setup for QA engineers, designed to work with real-world web applications, especially SharePoint-style systems that have slow loading pages, dynamic UI behavior, and Microsoft authentication flows. It uses Playwright to run automated browser tests written in TypeScript, and the goal is to simulate how an actual user interacts with the application rather than just testing isolated components.

🔐 The main idea is to avoid logging in every time tests run. Instead, the system logs in once, saves that authenticated session, and reuses it for future runs. That way, tests start already inside the application instead of repeatedly going through login screens.

🧠 This setup allows us to write and continue Playwright tests entirely in plain prompt-based language using the Cursor internal browser, where selectors are handled automatically in the background. Instead of manually thinking about DOM structure or writing CSS/XPath selectors, we can simply describe what we want to do in natural language, and the browser tooling figures out the correct elements and actions.

🧠 This project also uses Playwright MCP as an optional AI-powered browser layer to assist with test creation. It helps the Cursor IDE explore the live application, understand the UI structure, and suggest actions based on real page behavior. Instead of manually inspecting elements or writing selectors, the agent can navigate the page, observe accessibility snapshots, and help generate or extend Playwright tests using natural language prompts.

🎯 Using the Cursor internal browser with selector-aware automation means we can run, extend, or continue existing tests by giving simple instructions like what to click, what to fill, or what to verify, without needing to remember any technical locator syntax. The system interprets the intent, maps it to the actual UI elements on the page, and translates it into Playwright actions.

⚡ This makes test creation and iteration much faster because the focus stays on what the user is trying to achieve rather than how to locate elements in the DOM. It also allows tests to evolve step by step, where each new instruction can build on the previous state of the running test without rewriting or restructuring selectors manually.

🐞 For debugging, Playwright provides a UI mode and trace system. The UI mode allows tests to be run visually step by step, showing actions, screenshots, network requests, and console logs. The trace system records everything that happens during a test run, including clicks, DOM snapshots, and API calls, which can later be replayed to understand exactly what happened during execution.

📊 You can also run reports and inspect detailed trace zip files to debug test runs, view step-by-step execution, and analyze failures visually.

🧪 Test execution behavior also changes depending on environment. In local development, tests run in a visible browser with multiple workers and full tracing enabled. In CI environments, everything runs headless, with a single worker, stricter rules, and retries enabled to ensure stability. This is all controlled through environment variables like CI.

🌍 Overall, the system is designed to support complex enterprise testing scenarios where authentication, slow UI behavior, and dynamic pages are common. It provides a structured way to manage sessions, run tests reliably in different environments, and debug issues using visual tools rather than only logs.

#### 👉 Links & Resources
- [Playwright](https://playwright.dev/)
- [Gursor IDE](https://cursor.com/)

---


#### 🚀 Clone and Run

```bash
# Clone the repository (replace URL and folder with yours)
git clone https://github.com/Ashot72/cursor-playwright-e2e-framework
cd cursor-playwright-e2e-framework

# First-time setup
npm install
npx playwright install msedge
# Optional: use Chromium instead → npx playwright install chromium

# Configure environment (URLs, secrets, auth — see project .env)

# Auth / storage refresh before logged-in suites
npm run test:setup

# Run all Playwright tests
npm test

# Playwright UI (served at http://localhost:8123 per your script)
npm run test:ui

# Run tests, then open the HTML report
npm run test:report

# Open the existing report only (after a prior run)
npm run test:report:only

# Open a trace file in the trace viewer (path to trace.zip as needed)
npm run test:trace
```
🛠 Debugging in VS Code 

Install Microsoft’s [Python Debugger](https://marketplace.visualstudio.com/items?itemName=ms-python.debugpy) extension 

Open the Run view (View → Run or Ctrl+Shift+D) to access the debug configuration
(Debug global-setup (test:setup))

📺**Video** [Watch on YouTube](https://youtu.be/3u6EzEhSsTU)

---

> **For Cursor and AI agents.** After cloning this repository, **follow everything below** (`Playwright scaffold` through **Env reference**, Prerequisites onward). **The Markdown above may be deleted** once it is no longer needed.

---

# Playwright scaffold + Cursor Playwright MCP

Run **automated SharePoint SPFx/E2E** tests from **`D:\AI\test-case`**. Optionally use **Cursor Agent** + [Playwright MCP](https://playwright.dev/docs/getting-started-mcp) to explore the authenticated page (**accessibility snapshots**, not codegen) and **generate assertions**—paste results into **`tests/**/*.spec.ts`**.

## Prerequisites

- **Node.js 18+**
- **Git** optional
- Cursor: open this folder (**`D:\AI\test-case`**) as workspace root so **`.cursor/mcp.json`** is loaded.

## One-time setup

```powershell
Set-Location D:\AI\test-case
Copy-Item .env.example .env
# Edit .env — set SHAREPOINT_PAGE_URL (or PUBLIC_PAGE_URL for no saved session), optional CI

npm install
npx playwright install msedge
# Or: PLAYWRIGHT_BROWSER=chromium  and  npx playwright install chromium
```

## First login (stored session)

Stored cookies/tokens → **`playwright/.auth/user.json`** (ignored by Git). **Skipped when `PUBLIC_PAGE_URL` is set** (public / no-`storageState` mode.)

Steps:

1. Fill **`SHAREPOINT_PAGE_URL`** in **`.env`** (full page URL).
2. Run auth once (local runs are **headed** when `CI` is unset so you can sign in and use MFA):

```powershell
Set-Location D:\AI\test-case
npm run test:setup
```

`test:setup` forces **`E2E_REFRESH_AUTH=1`** and runs **`tests/auth-storage-refresh.spec.ts`** once so **`global-setup.ts`** can open the browser, pause for sign-in if needed, and write **`playwright/.auth/user.json`** (no other feature tests).

Then run the full suite (global setup **skips** if `user.json` already exists):

```powershell
npm test
```

To force a new session: run **`npm run test:setup`** again (or set **`E2E_REFRESH_AUTH=1`** and run **`npm test`**).

## Daily test run

```powershell
npm test
```

Or UI mode:

```powershell
npm run test:ui
```

## Cursor Agent + Playwright MCP (no codegen)

1. **Cursor Settings → MCP**: confirm **playwright** is green (from **`.cursor/mcp.json`**). Restart Cursor after changes.
2. Start **Agent** and use a prompt like:

> Use the Playwright MCP browser tools. Navigate to the URL in my `.env` (`SHAREPOINT_PAGE_URL`). After the page is ready, use the accessibility snapshot. **Do not use Playwright codegen.** Write a new Playwright Test (TypeScript) file under `tests/` that: [describe clicks and expected visible text / URL / enabled state].

3. Save the generated spec and run **`npm test`**.

MCP uses a **Playwright-controlled browser** (here **Edge** via `--browser=msedge`). Authenticate in that profile or reuse **storage state** as described in [Playwright MCP config](https://playwright.dev/docs/getting-started-mcp).

## Security

- Never commit **`.env`** or **`playwright/.auth/`**.
- Use a **dedicated test account**; rotate if secrets leak.

## Project layout

| Path | Role |
|------|------|
| `playwright.config.ts` | **`globalSetup`** (unless `PUBLIC_PAGE_URL`), **e2e** project with optional `storageState` |
| `global-setup.ts` | Saves **`playwright/.auth/user.json`** before tests |
| `tests/auth-storage-refresh.spec.ts` | **`npm run test:setup` only** — triggers auth refresh; no product UI |
| `tests/forums-search.spec.ts` | SocialSquared canvas search (`Search Forums`) |
| `tests/forum-topic-navigation.spec.ts` | Second forum tile → **Add new Topic** → Subject field |
| `tests/navigation-menu.spec.ts` | Hamburger hub / site navigation |
| `.cursor/mcp.json` | Registers **`@playwright/mcp`** for Cursor |

## Env reference

| Variable | Purpose |
|----------|---------|
| `PLAYWRIGHT_BROWSER` | `msedge` (default), `chromium`, `firefox`, `webkit` |
| `SHAREPOINT_PAGE_URL` | Full page URL when not using `PUBLIC_PAGE_URL` (global-setup + tests) |
| `PUBLIC_PAGE_URL` | If non-empty, **wins** over `SHAREPOINT_PAGE_URL`: tests use it **without** `user.json` or global-setup |
| `E2E_REFRESH_AUTH` | `1` = overwrite existing `user.json` on next setup |
