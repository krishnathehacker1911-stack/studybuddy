# Development status

Last updated: 2026-12-09

## Completed in this foundation pass

- [x] Inspected the available workspace toolchain: Node.js 20.20.2, npm 10.8.2, Python 3.13, Java 21.
- [x] Identified that this Expo SDK requires Node.js 22.13+; no Android SDK, `adb`, or emulator is configured in the workspace.
- [x] Created the Expo Router TypeScript project.
- [x] Added the StudyBuddy theme palette and system light/dark tokens.
- [x] Added Buddy as a lightweight native-view mascot placeholder.
- [x] Built the welcome screen and a validated starter-profile flow.
- [x] Persisted only the starter profile locally with AsyncStorage; no password/authentication is stored.
- [x] Configured the five primary navigation tabs and honest empty states.
- [x] `npm run typecheck` passed.
- [x] Expo dependency compatibility check passed (`expo install --check`).
- [x] Expo Doctor passed: 20/20 checks.
- [x] Expo web bundle compiled and served with HTTP 200.
- [x] Android JavaScript bundle export passed (`expo export --platform android`); this is not an APK/AAB build.
- [ ] Run on an Android emulator or physical Android device. **Blocked in this workspace** until Android Studio/SDK or a connected device is available.
- [ ] Complete emulator/device smoke test and capture any runtime issues.

## Pending by roadmap phase

### Phase 1 — Foundation

- [ ] User-side Android Studio/SDK setup and first Android run.
- [ ] Replace the temporary Expo icon/splash assets with approved StudyBuddy artwork.

### Phase 2 — UI/UX and onboarding

- [ ] Registration, login, password reset, and secure authentication.
- [ ] Full student onboarding, routine setup, subject/exam forms, and working home dashboard.
- [ ] Accessibility pass, motion polish, and dark-mode review on device.

### Phase 3 — Timetable

- [ ] Manual weekly editor and recurring events/exceptions.
- [ ] File picking/upload, supported-format parsing, extraction review, and explicit confirmation.
- [ ] Conflict/uncertainty validation and timetable tests.

### Phase 4 — Backend

- [ ] FastAPI service, Supabase project, migrations, auth, RLS, storage, and API client.
- [ ] Server-side secret management, rate limiting, ownership checks, and backend tests.

### Phase 5 — Planner

- [ ] Deterministic availability calculation, conflict detection, task ranking, scheduling, and replan confirmation.
- [ ] Unit tests for overlaps, meals, sleep, exams, weak subjects, and insufficient time.

### Phase 6 — Advanced features

- [ ] Focus timer, chatbot, notifications, progress analytics/gamification, and ICS export.

### Phase 7 — Testing

- [ ] Feature, security, API, device, and accessibility test coverage.

### Phase 8 — Deployment

- [ ] EAS Android build profiles, signed APK/AAB, release checks, store listing, and privacy documents.

## Environment notes

The sandbox has no `ANDROID_HOME`, `ANDROID_SDK_ROOT`, `adb`, or Android Studio. Node 22 was available via an ephemeral `npx node@22` runner for Expo-compatible project commands; on a development computer install Node 22.13+ normally so standard `npm` and `npx` scripts work without a wrapper.

`npm audit` reports three moderate transitive `minimatch` advisories in Expo's fingerprint dependency. The automatic force-fix proposes downgrading Expo across a major SDK version, so it was not applied. Revisit with a compatible Expo/dependency update before release.
