# V9.1 recovery and question integrity

Review branch based on c30f0c6. This change is independent of explanation PR #20 and requires no paid service. The original bank, grading keys and saved attempt IDs are unchanged.

## Scope

- archive91.js assigns recognised keys to progress, annotations, daily work, History, Economy, the BPSC Personal Library and audio. Unknown keys, other portals, app shell caches and offline downloads are outside reset. The browser storage estimate includes caches.
- storage91.js uses pe.library9.BPSC (books and files) and peStudyRecordings (tracks). The archive preserves book notes and marks, binary file content and file metadata. Local storage and the active tab’s selected session storage are included.
- recovery91.js previews new, identical and conflicting records. A conflict stops the operation. No existing record is silently replaced. No legacy file authorises reset.
- reset.html requires a matching archive, typed confirmation and final confirmation for destructive actions. Both restore and reset require a controlling service worker, a successful tab check and an exclusive Web Lock. A cache update loads the page and its modules together.
- v21.js adds a Source repair queue in Preparation centre → Question bank audit. Its JSON export includes reasons and IDs. Fourteen G15 items lack matching lists. E27-013 has a stem and option mismatch. These 15 unchanged records are held from new V2.1 sessions, including one already disputed. A source editor should compare the paper and final key before replacing text. Existing attempts, other modes and original wording remain available.

## Checks

Run `node --test tests/recovery91.test.mjs` using Node 22.13 or newer. For device checks use a disposable profile on a dedicated test origin.

1. Add a marked PDF with page notes, a short audio recording, attempts and unrelated portal records. Download and reopen the archive. Verify it on an empty profile. Compare the file digests and open the document and recording.
2. Restore twice. Expect no extra records. Change a destination record and check that restore is blocked. Corrupt one byte in the manifest and in an attachment. Both imports should fail.
3. Open another tab. Confirm changes are blocked. Close it, select only the PDF category, reopen the matching file, type RESET and confirm. Check that all unrelated data remain. Restore the PDF and repeat with all selected categories.
4. Simulate storage failure after the first database transaction. Check for rollback and verify the previous values. Also test quota exhaustion, blocked databases, iOS Safari, Android, airplane mode and an interrupted worker install before broad release.
5. Check Source repair queue against the exam originals. Verify that all previously held questions stay held and a repaired question leaves the exact-text queue.

Local results on synthetic data: Node archive checks passed. Headless Edge exercised IndexedDB round trip, duplicate skipping, a simulated interrupted operation with rollback, selective and complete scoped removal, portal isolation and the uncontrolled-worker guard. The recovery page test used the actual worker with placeholder responses for unrelated assets. It covered two tabs, caching of recovery files, typed confirmation, restore, damaged files, conflicts, legacy filtering and 320 px content width. The local bank scan found 15,689 unique IDs, four missing fields, one conflicting group and 15 matches for the repair queue. No real student profile was used.

## Limitations and rollback

The archive is not encrypted. Its manifest is limited to 32 MiB. Binary content is stored separately inside the archive and hashed in chunks. Memory and download limits depend on the browser. Archives containing potentially active markup, unsupported records or incomplete PDF pairs may require manual review. Keep the original profile and use feature-specific exports where necessary. Only import trusted files.

Storage operations across independent databases are not atomic. Failed writes trigger compensating operations and a fresh comparison. A process crash or power loss can interrupt recovery. Keep the verified external copy. This is not a guarantee of crash recovery, cloud sync, universal browser compatibility or full-device QA.

Before release, verify the merged worker cache name and app shell against the current main branch. Roll back via a reviewed revert with a fresh cache identifier. Keep the safe recovery route available and disable reset if necessary. Never re-enable the old origin-wide deletion handler. Reverting code cannot bring back deleted data.
