# Priyadarshi Edutech V2.1 — implementation and pre-deployment audit

Date: 28 December 2026. Latest inspected main baseline: `ee68953562ad6c6735c8518baa83444c0905c302` (V2.0). All previous content and data paths remain unchanged. The V2.1 module extends the original interface, not a separate site.

## What changed

| Feature | Implementation |
|---|---|
| Preparation centre | New overview uses actual local coverage and accuracy, chapter counts, due revision and next daily target. No predicted score or artificial progress. |
| Performance intelligence | Existing latest-answer history by subject/topic; V2.1 response statistics, active time, sure-but-wrong, guess accuracy, elimination use and correct-option elimination; recent submitted tests and negative-marking loss. Practice first response and test final response recorded once per session/question. Prior history remains distinct; no retroactive timing or confidence guesses. |
| Study coverage tracker | 277 general study chapters and 44 PYQ conclusion chapters, individually manually checked. Includes separate original daily note and Endgame completion counts. Not official-syllabus completeness. |
| Personalized planner | Configurable local daily study-minute and PYQ goals, next incomplete day/notes, due/overdue revision, weak topic and new questions; manual task checklist and seven-day revision schedule. |
| Custom mock/practice | Subject/topic/source year, BPSC-only, wrong/unanswered/bookmarked/due, custom count/duration/penalty, shuffled/original order, optional same-item deduplication, and retry wrong/unanswered. New sessions exclude structurally suspect items pending source review. |
| Question quality | Complete structural scan; repeated-question groups, conflicting keys, empty fields/options, missing explanations, review flags and full JSON report export. Original records and IDs preserved. |
| Search | Across chapter titles, daily notes titles, verified Endgame targets, and original PYQ questions. No fabricated target links. |
| Notes | Chapter checklist, linked PYQ split-screen self-check (unscored, so no duplicate progress), existing scored practice still accessible; browser TTS and explicit dictionary link available when supported. No claim of automatic translation. |
| Audio | A separate bundled-lecture mini player persists across internal navigation with all 30 existing tracks, speed, seek, shared resume, manual next and opt-in auto-next. Local-file audio remains supported in original inline reader. Browser/OS background playback policies apply. |
| PWA | New versioned shell and module caching; revalidate core requests; preserve prior selective offline cache and all local settings/progress. |

## Non-destructive question integrity audit

All 15,689 existing records inspected by program. This is a structural and consistency audit, not an independent factual check of each question or claim that all remaining answers are correct.

| Metric | Count |
|---|---:|
| Original question records | 15,689 |
| Original eligible answer keys | 15,296 |
| Existing disputed/unscored answer keys | 393 |
| Duplicate record IDs | 0 |
| Missing required content (including empty option text) | 4 |
| Missing explanation | 3,470 |
| Rows with repeated normalized options | 29 |
| Unusual option structure (<4 or unexpected choice labels) | 0 |
| Exact normalized stem + option-text groups | 68 |
| Repeated normalized stem groups | 194 |
| Same-item groups with conflicting eligible answer texts | 1 |
| Additional eligible records held from new V2.1 generated sessions | 35 |
| New generated session pool before subject/topic filters | 15,261 |

A "repeat" is a normalized comparison of stem/choice text independent of choice order; different historical papers may intentionally repeat a concept. No questions are deleted. The duplicate exclusion checkbox only deduplicates a new session. The 35 held records remain accessible in the original archive with a source-review notice. The original legacy scorer and archived performance are unchanged; if accessing an older session containing one of them, use the review notice or skip rather than relying on a suspect single key.

### Source-reviewed conflict
- IDs: `Polity:P10-050` and `Modern History:O92-025`. These refer to the same MPPSC State Service Prelims 2019 partyless-democracy question with different single answer keys.
- The Set A Q2 mirror shows the original answer choices ([paper mirror](https://files.freshersnow.com/wp-content/uploads/2022/01/MPPSC-AMO-Old-Paper.pdf)); the independent [paper transcript](https://www.unlockias.in/pdfs/state-pcs/mppsc-2019-prelims-question-paper.pdf) also identifies Q2. MPPSC's [official final key dated 6 February 2020](https://mppsc.mp.gov.in/uploads/answer/SSE_Pre_2019_Final_Answer_Key_06_02_2020.pdf), Set A Q2, accepts C and D. Its primary paper PDF could not be fully decoded in this environment. Both records are held from new scored V2.1 sessions, rather than silently choosing one or rewriting the original key. Existing original scoring implementation supports only single-key questions.
- Four incomplete content records: `Modern History:O47-038`, `Ancient History:A11-111`, `Medieval History:M27-047`, `Indian Geography:G14-003`. Source verification is required before repair.
- Full candidate IDs, including repeated groups and conflicting groups, can be downloaded from **Preparation centre → Question bank audit → Export full audit IDs**. Manual flags are stored only on the device.

## Browser regression evidence

Fresh Chromium on local server with the actual GitHub baseline files and V2.1 extensions. The full existing V2 suite and V2.1 suite passed. Audits reflect tested samples, not every combination or every device.

| Test | Result |
|---|---|
| Original data counts: 15,689 main records, 1,575 daily practice MCQs, 54 Endgame links | PASS |
| All 28 day routes, exact target links/subject/combined placement; no Maths misassignment | PASS, original regression rerun |
| Saved pre-existing study and Endgame progress; external opening independent from completion | PASS |
| Original Day 17 PDF byte equality, note images, audio playback and seeking | PASS |
| Original practice, timed test, ordered/shuffled mode, option elimination, PYQ analytics, full-length Day 06 answer sheet | PASS |
| Existing dark mode and blue light filter | PASS |
| Chapter checklist persisted after reload; chapter split view and answer reveal | PASS |
| Planner goal/checkbox saved and reloaded | PASS |
| Custom test filters/count/negative marking, final-answer scoring, no duplicate finish, confidence, elimination and active time | PASS; sampled 5 questions (1 right, 2 wrong, 2 skipped, penalty .25 -> .50) |
| First response logged once in practice; retry wrong; advanced analytics | PASS |
| Structure audit, JSON export and manual flag | PASS |
| Global search Day 17 source matches and navigation | PASS |
| Floating playback after navigating to dashboard; 1.5x speed, next track, close stops audio | PASS |
| Dashboard/day/test layout and V2.1 dialog no horizontal overflow at 390, 768, 1440 px | PASS |
| Service worker, manifest, selective offline Day 17 download and offline reload/reader | PASS |
| Uncaught page JS errors and console errors | None during V2.1 checked flows |

The source URL/target new-tab browser verification was performed in V2.0; this V2.1 regression again checked the requested navigation URL and target attribute. The independent Google Site is not copied or modified. Production publication and live UI are verified separately after the GitHub Pages workflow.

## Limitations and next phase
- Google login/cloud sync and secure editing/admin panel need an authorized backend, data rules and OAuth configuration. No credentials or fake login are embedded. No third-party test results are synchronized.
- Full source-by-source factual verification and repairs for all candidate questions are pending. The existing archive retains previous content and marks. The new session pool prevents the 35 high-priority suspected records from being selected by V2.1's generation tools, not by every older test mode.
- OS-level install, TTS voice availability/pronunciation, dictionary website results, every audio track and auto-next natural ending, all browser types and all offline variants were not individually exercised; browser/OS policies may limit background/speech playback.
- V2.1 did not restructure the 12 MB main HTML or large media assets. Performance enhancements target cached shell revalidation, lazy audit and existing lazy-load flow; no production speed benchmark or latency reduction claim.
- Official source Day 19–28 remains unpopulated per prior source inspection; this update does not invent links. Leaderboard, AI tutor, automatic scheduled external link monitoring, and a server-hosted admin console remain future features.
