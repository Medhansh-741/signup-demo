# Rules for agents working in this repo

This app is the target of A/B experiments run with Flagsmith Experimentation.

- Every new version is built **behind one Flagsmith multivariate flag**. Never replace or delete the
  current version (the control) while an experiment is being set up.
- Use the `@flagsmith/flagsmith` package (not the old `flagsmith` package). `app/flagsmith.ts` already
  initialises it with `enableEvents: true` and a stable visitor identity — reuse `useVisitor()`.
- Read the flag with `flagsmith.getExperimentFlag("<flag>")`. That call records the exposure.
  Branch on its `.variant` (the variation key); treat `null` or the control key as the current version.
- The metric event is `signup_completed`, sent with `flagsmith.trackEvent("signup_completed")` on a
  successful signup. Keep it in every version, and keep the name exactly the same.
- Commit to the branch you were given (`exp/run-N`). Never commit to `main`.
- Run `pnpm build` before you commit. If it fails three times, stop and report the error.
