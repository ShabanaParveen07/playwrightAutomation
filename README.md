# Playwright Typescript Test Suite

A Playwright test automation project using TypeScript, Playwright Test, and Allure reporting.

## Project structure

- `tests/` - Playwright spec files and test folders
- `utils/customReports.ts` - Custom HTML report helper
- `playwright.config.ts` - Playwright test configuration
- `tsconfig.json` - TypeScript compiler settings
- `package.json` - Node dependencies and project metadata
- `allure-results/` - Allure results output
- `playwright-report/` - Generated Playwright HTML reports

## Setup

Install dependencies:

```bash
npm install
```

If you use Playwright browsers for the first time, install them with:

```bash
npx playwright install
```

## Run tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/<your-file>.ts
```

## Reporters

This project uses:

- `line` reporter for console output
- `allure-playwright` reporter for Allure integration

The `utils/customReports.ts` file contains a custom HTML reporter used for live report generation.

## Environment variables

Optional environment variables supported by the project:

- `TEST_ENV` - test environment name (default: `UAT`)
- `CLIENT_NAME` - client name displayed in generated reports
- `TEST_AUTHOR` - author name set in reports
- `CI` - sets CI mode behavior for retries and worker count

## Notes

- `headless` is currently set to `false` in `playwright.config.ts`.
- Screenshots are collected on test failure, and trace collection is enabled on first retry.
