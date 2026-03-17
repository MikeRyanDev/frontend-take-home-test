# Ticketing React Take-Home

This repository is a modernized starter for a React take-home exercise.

## Starter contents

This repo ships with:

- a Vite + React + TypeScript app
- routed list and detail screens
- an in-memory fake API with randomized delay and failures
- a small baseline test suite
- intentionally sparse route components

## Local setup

```bash
npm install
npm run dev
```

Run the baseline checks with:

```bash
npm run build
npm run test
```

## Assignment

Build out a small ticketing app where a user can:

- add tickets
- filter tickets
- assign tickets
- complete and reopen tickets

This starter is intentionally incomplete. Your job is to decide how the product should work and take it from scaffold to a solid working app.

## Requirements

- The app must have two screens:
  - a list screen at `/`
  - a details screen at `/tickets/:ticketId`
- Use React and TypeScript. The repo already uses Vite.
- Use whatever local state or component structure you think fits best.
- Decide how data should load on each screen and how list/detail state should relate to each other.
- Write a small number of meaningful tests. Two to four focused tests are enough.
- Handle async behavior carefully. The fake API has randomized latency, and it can be configured to fail.
- The fake API accepts `AbortSignal`, so you can cancel in-flight work if you want to.

## What We Are Looking For

- clear React code and component boundaries
- good product judgment for a small app
- sensible handling of loading, empty, and error states
- safe async behavior under slow responses
- reasonable tradeoffs for the amount of time available

## Constraints

- Aim for about two hours of work.
- Do not over-invest in polish or exhaustively test every detail.
- You do not need a real backend. The provided fake API is enough.

## Helpful Context

- The fake API lives in `src/lib/fakeApi.ts`.
- The routes do not load or manage data for you. Decide how and where the fake API should be used.
- If you want to pressure-test your solution, increase the delay range or failure rate in the demo API configuration.
- The current scaffold intentionally leaves the core product interactions unfinished.
- The details route is intentionally sparse. Decide what data it should show, how it loads, and what can be edited there.
- You can keep the implementation simple. We are more interested in your decisions than in framework-heavy architecture.

## Submission

Please send:

- a link to your GitHub repository for the exercise
- short notes describing any major tradeoffs or known gaps
- approximately how much time you spent
