# Priyadarshi Edutech V2.0 — pre-deployment regression audit

Date: 28 December 2026 (India). Base: `98ff298e39c488952ca6c4d408f1ac29dfb79600`. Existing backup/checkpoint: `revision-day17-20261228`. This is a factual pre-deployment record; GitHub Pages workflow and live-domain verification are separate post-promotion checks.

## Endgame integration
See [complete 84-session mapping](ENDGAME72-MAPPING.md). All 28 days and 84 session destinations inspected, including homepage-omitted S03 Day 10 and Day 24. 54 available exact individual test pages and embedded destinations returned HTTP 200; 45 subject tests + 9 cumulative tests. Title, day, subject and session checked against source identifiers and embedded headers. Day 06 and 12 each have three cumulative subject sets, and Day 18 has three cumulative/mixed sets; each grouped into a single separate combined section per day, with three independently tracked tests. Day 19–28 all 30 empty sessions. 15 additional Current Affairs rows; no duplicate BSH/History rows. No test assigned to Maths. Separate 16 D-CABS tests inventoried, not attached to any day without verified day identity.

| Check | Result |
|---|---|
| All days, sessions, original titles, subject codes, correct day/subject/session, direct URLs | PASS — all 84 destinations inspected; 54 available source pages and embedded endpoints HTTP 200 |
| Combined Day 06/12/18, checks of Day 24/28 and others | PASS — 9 combined/cumulative tests rendered in three separate sections, no other confirmed combined tests |
| Correct destination, no duplicate test or unrelated subject link, additional rows, BSH distinct from H | PASS — automated all-28-day DOM assertions checked every rendered test ID, URL, combined flag and subject placement |
| Multiple same-day cumulative tests | PASS — three distinct URLs and completion controls per section |
| Missing/unavailable | 30 empty sessions intentionally have no attempt link |
| Direct one-click new-tab access | PASS for exact clicked navigation request and target=_blank; original Day 01 History loaded in live browser with practice/test choice. Local automated browser external navigation itself restricted by environment. All 54 original endpoints HTTP checked, not each individually clicked in interactive browser |
| Authentication | Original public landing pages and embeds accessible without redirect; no credentials used; submission or subsequent authentication not tested |
| Tracking | PASS — original study checkbox and separate Endgame completion persisted after reload; external opening did not auto-complete, combined manual completion counted separately |
| External test score synchronization | Not implemented or claimed; only manual completion |
| D-CABS series | 16 source pages inventoried and embedded destinations HTTP 200; no verified daily session identity, not integrated into the daily programme |

## V2.0 phases

| Phase | Implementation status and test evidence |
|---|---|
| 1 Audit | Reviewed current repo and matching local source/asset hashes; inspected 84 source sessions; decoded bundled PDFs and reader images, audio, tested core journeys and widths. Not an exhaustive factual validation of existing questions |
| 2 Dashboard/navigation | Added wide responsive dashboard enhancements, study heatmap, progress insights, countdown, search shortcut, local data export; desktop/tablet/mobile layout tested |
| 3 Test UI | Added review flag, confidence, per-question time/fullscreen tools without changing scoring; sample original practice/test, option elimination, ordering/shuffling, scoring and navigation tested |
| 4 Revision | Mistake reasons, spaced recall schedule, wrong-question retry, quick revision cards; sampled flows tested |
| 5 PYQ | Added priorities/year filter and timed-test launch; existing PYQ analytics and sample test tested; complete question-by-question factual audit remains outside verified scope |
| 6 Reading/audio | Reader resume, font size, ruler in text notes, sepia/AMOLED, selected-excerpt notebook, audio controls, bookmark/timestamp and sleep timer; reader, original download and audio playback/seek tested. Not all settings tested individually |
| 7 Daily planner | Integrated 54 original tests without copying their question banks; 105 new Day 17 practice questions sourced from the provided notes, 35 per subject. All 28 routes and Day 17 practice/quick revision tested |
| 8 PWA/offline | Manifest/icons, versioned service worker, selective offline day downloads and cached range support; service worker active, manifest found, Day 17 3/3 files cached, offline reload and reader tested. OS-level install prompt, every day and offline audio playback not individually tested |
| 9 Login/cloud | Pending — no authorized identity backend, Google OAuth client configuration or cloud data endpoint. All tracking is local; no credential/token exposure |

## Regression results
Automated Chromium local-browser suite using actual repository files: ALL CHECKS PASSED. No uncaught page errors or console errors during the sample flows; three cancelled blob/audio requests during navigation, not missing assets. Initial DOM and extension load 2.121 s locally, not production network performance.

| Existing feature | Evidence / status |
|---|---|
| 28-day planner and saved progress | All days rendered; checked original saved checkbox after reload; original stats unchanged (47 items, 345 reader page images, 17 available original study days) |
| Existing notes and downloads | All 345 reader images decoded; 53 bundled PDFs opened (837 PDF pages including duplicated legacy test assets); sampled chapter and Day 17 note reading; Day 17 geography PDF downloaded and bytes matched supplied file |
| Audio | All 30 audio files decoded/probed; actual Day 17 geography audio playback, seeking and bookmark tested; not every audio played interactively |
| Existing question banks | 15,689 unique bank IDs retained; 15,296 eligible answer keys, 393 already disputed/excluded by original validation. Original daily question bank file unchanged: 42 sets/1,470 questions; new separate Day 17 file adds 3 sets/105, total 45/1,575 |
| Math | Original rows and study assets untouched; no unrelated external links; new Day 17 Math practice set only |
| Subject/chapter/topic practice | Sample subject and chapter quiz, source and shuffled order exercised; every individual topic not independently tested |
| Practice/Test mode, navigation, elimination and negative marking | Sampled actual tests, question selection/navigating, review flag, confidence, elimination, mistake reason, and 1 correct + 1 wrong = 0.67 score with -1/3 |
| Timer and full test | Existing Day 06 full-length timed test entry, answer sheet and result submit/150-question result checked; long-running timer expiry not tested |
| Existing PYQ and performance | Analytics page and test result rendered; study insights and revision dialog checked; not every analysis filter sampled |
| Search | New Ctrl+K search matched a PYQ; old data search retained |
| Dark and blue light | Existing theme toggle and blue-light dialog checked |
| Print | Existing implementation retained unchanged; physical print output not tested |
| Mobile/tablet/desktop | Chromium viewports 390, 768, 1440 px; dashboard, day page and test checked for no horizontal overflow; tablet dropdown overflow corrected and retested |
| PWA and offline | Service worker active, manifest present, selective Day 17 caching and offline reload/reader verified |
| Existing branding, domain and deployment settings | Main HTML, question banks, data, audio, art assets and custom-domain configuration are not replaced by this patch |
| Google login/cloud sync | Blocked until authorized configuration; no false sync claims |

## Scope and remaining limitations
This integration extends the existing interface instead of replacing it. The original tests remain on their original site, require network access, and use separate device-local manual tracking. No original Endgame question bank is duplicated. Further audio features (cross-page/background player, synchronized notes, playlists/auto-next), dictionary/translation and chapter split-screen remain possible future enhancements and are not claimed completed. Full factual verification of 15,689 existing questions, all-browser/device testing, OS install, print output, external test submission and production performance remain unverified. Inspect the production workflow and live domain after promotion; no deployment success is claimed by this pre-deployment report.
