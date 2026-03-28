# Playwright Tests

## Overview

This repository contains end-to-end and API tests implemented using Playwright.

The project demonstrates a scalable and maintainable test architecture using:

- Page Object Model
- Environment-based configuration
- Built-in Playwright fixtures
- UI + API testing
- Failure diagnostics

---

## Setup

Install dependencies:

```bash
npm install
```

---

## Environment Configuration

Create environment file:

```
config/default.env
```

Example:

```
BASE_URL=https://demoqa.com
API_BASE_URL=https://jsonplaceholder.typicode.com
DEFAULT_PERMISSIONS=geolocation
```

---

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run with UI:

```bash
npx playwright test --ui
```

---

## Features

- No fixed waits (uses Playwright auto-waiting)
- Page Object Model for maintainability
- Separation of UI and API tests
- Environment-driven configuration
- Failure diagnostics:
  - Screenshots
  - Traces
  - Videos

---

## Engineering Reflection

### 1. How would you scale this framework to support 300+ tests?

I would organize tests by feature/domain and introduce reusable fixtures and utilities.
Page Objects would be extended with shared components.
Test data would be centralized and parametrized.
Parallel execution would be optimized using Playwright projects and sharding in CI.

---

### 2. How would you reduce and monitor flakiness in CI?

- Avoid fixed waits and rely on built-in auto-waiting
- Use stable selectors (role-based or data attributes)
- Add retries only as a safety net (not as a fix)
- Collect traces, videos, and screenshots on failure
- Track flaky tests over time and quarantine if needed

---

### 3. What test strategy would you run on every Pull Request vs nightly runs?

**Pull Request:**

- Smoke tests
- Critical user flows
- Fast API checks

**Nightly:**

- Full regression suite
- Cross-browser testing
- Edge cases and data-heavy scenarios
