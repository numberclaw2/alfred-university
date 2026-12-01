# Alfred University | Education release 1.0

**Purpose:** CETa education using pre-authored, local instructional methods. No language model, relay, AI account, provider token or separate private backend is needed or included.

## Open the classroom

Extract this complete archive. On Windows, run `Start Alfred.bat` if Python 3 is installed. On macOS/Linux, run `python3 start_alfred.py` in the extracted folder. Open http://127.0.0.1:8765/alfred-study-hub.html. Alternatively, use `python -m http.server 8765 --bind 127.0.0.1 --directory site`. Keep the server window open. A different origin has separate browser storage.

Use **My classroom → Continue studying**. It selects the first unfinished started module in curriculum order, then the first unstarted module. The remaining module list lets you choose another one. Use the diagnostic or choose Study this idea first. Work through the prediction, full existing lesson, worked examples and comprehension checks; complete assigned reading when prompted. Review due or weak concepts. Use the concept exploration panel during teaching or after committed checks for authored explanations, prerequisites, numerical practice, recall cards and study tools. Formal course work and assessments remain available in the original classroom.

## Install on existing GitHub website (when ready)

No intermediate package is needed. This archive is based on your supplied original repository ZIP. Back up your current site, academic progress and any formative records before changing files. Compare the original files on your current branch against `EDUCATION-MANIFEST.json` and the original archive; if they have changed since that archive, reconcile rather than blindly overwrite. Upload the **contents** of `deployment/site-changes/` into the existing website root, preserving relative paths. Do not upload the containing folder, QA fixtures, or documents. The change set contains 54 files relative to the original archive. The full static site is also in `site/` for a fresh installation.

If an intermediate AI-enabled build was installed, remove `alfred-ai-core.js`, `alfred-cloud-core.js`, `alfred-cloud-ui.js` from the website after backing up, and retire any separately deployed optional backend. The user has previously said intermediate builds were not uploaded; no remote action is taken here. Do not remove the original academic Cloud Sync service or its settings. The new cache version replaces the older Alfred cache when successfully activated. Do not clear browser data as a routine upgrade step.

## Backups and rollback

Academic progress uses the existing academic backup and Cloud Sync. Formative learning evidence, notes, routes, plans and flashcards are backed up separately using Formative record transfer. Backups contain private plaintext; store securely. Restore to a compatible fresh copy; conflicting records are refused rather than overwritten. Historical external-review and dialogue records remain readable/portable, but no new connected review is provided and prior external-review approvals do not influence instruction. Roll back by restoring your prior repository snapshot and its service worker; newer formative records may require the newer build, so retain exports before rolling back.

## Status

This package implements the corrected education-only scope. The 54 current checks reported in `FINAL-EDUCATION-REPORT.md` include structural checks and Chromium fixtures. Hands-on study, hosted/offline operation and comprehensive item-level academic review remain unverified. Do not interpret the question count or structural competency coverage as proof of exam readiness. No GitHub or cloud account was changed.
