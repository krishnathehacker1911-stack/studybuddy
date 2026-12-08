# Tests

Automated tests will be added alongside implemented features. Current foundation checks are:

```bash
npm run typecheck
npm run web
```

The manual Android smoke test is to open Welcome, submit a valid starter profile, verify the Home tab opens, edit the profile, restart the app, and confirm the local profile remains. Android execution is blocked in the current workspace because no Android SDK/emulator is installed.
