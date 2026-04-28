---
description: Run all pre-PR checks in parallel and summarize results
---

// turbo-all
1. Run linting. // parallel
2. Run `npm run lint` // parallel
3. Run `npm run type-check` // parallel
4. Run `npm run test -- --passWithNoTests`
5. Collect the output of all three commands.
6. If any command failed, list the errors grouped by check type.
7. If all checks passed, confirm the branch is ready to open as a PR.