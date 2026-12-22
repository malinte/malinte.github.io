# Contributing

## Setup

1. Install Node.js 26 (see `.nvmrc`) and pnpm.
2. Run `pnpm install`.
3. Run `pnpm dev` and open http://localhost:4321.

## Checks

`pnpm check` runs formatting, linting, type checking, tests and the build. CI runs the same command on every pull request.

## Workflow

1. Every change starts as an issue.
2. Create a branch named after its type and the issue number, for example `feat/4-koi-pond` or `fix/12-nav-link`.
3. Commit with [Conventional Commits](https://www.conventionalcommits.org), for example `feat(web): add journey section`.
4. Open a pull request that says `Closes #4`, wait for CI to pass, review your own diff, then squash and merge.
