# Arena availability and ready-change publication, 6 December 2026

## Confirmed intermittent failure

The owner's screenshot shows a bare status=starting response. The same failure was reproduced on /courses/maths4u-9231-fp1/topics/fp1_polar_families before reloading successfully. Hostinger runtime logs confirm workers exit after 300 idle seconds (11:42:41 and 11:49:46 Asia/Tashkent); the next worker started at 12:02:50.869 and was ready at 12:02:55.258. The previous wrapper returned immediate HTTP 503 JSON for every route during that interval. A normal browser did not retry it.

Severity: high. The first visitor after idle, including a crawler, may receive an error instead of public learning content. This is a runtime cold-start defect; no broken lesson content or missing course was confirmed.

## Implemented correction

A bounded readiness gate holds safe GET/HEAD page requests for up to 20 seconds and dispatches each once when unchanged database, migration, administrator and Next preparation succeeds. The original URL and query are retained. API probes and all writes still receive immediate 503 and are never buffered/replayed. At most 64 page requests wait; disconnected requests release their slots. Failure remains closed. A slow or full gate returns a no-store, noindex HTML 503 with Retry-After and a five-second automatic retry for HTML navigation. Non-HTML consumers keep the retryable JSON response. No private content is served before application authorization.

The standalone pack explicitly includes the CommonJS gate. CI includes the new readiness cases and the reviewed archive support/native-MS suites.

## Local checks

- Fourteen real loopback HTTP readiness regressions pass.
- Twenty-eight archive/startup/diagnostic cases pass; one POSIX-only permission case is skipped on Windows and remains in Linux CI.
- Focused ESLint passes. Existing verified Node 22 Next build reused: application source is unchanged by the wrapper fix. Standalone repackaging passes its artifact audit (33,487 files); the runtime/inclusion package test passes.
- Sandboxed loopback tests cannot connect; verified runs use the authorized local execution environment. This is not a product defect.

## Backup and preservation

Fresh export: arena-before-startup-hyperbolic-20261206.sql.gz in the owner's Downloads, 44,970,531 bytes; SHA-256 6a02ae3d4ed4ff394eb33edceb5fc8be96ce737023936e22b2c4fc2f26268da6. All 83 table schemas and 82 data tables are included. The unchanged binary PDF table ExamArchivePaperDocument has schema only (its existing 2,441 source documents are not changed by this release). COMMIT footer and question/progress/support schemas are verified. Exact live counts and 21 table checksums are captured before release in private local evidence.

This release must preserve accounts, course/question identities, bank versions, grants, attempts, answers, assignments and progress. Hyperbolic support publication, if applied, is append-only: eight answer/solution revisions plus three source-compared native MS corrections; no source content is replaced. No new exam papers or variants are imported.

## Separately requested ChatGPT access check

Before deployment, direct HTTPS GETs for the homepage, robots, sitemap and the reported Polar lesson return 200 with browser, ChatGPT-User and OAI-SearchBot identifiers. Public robots permits these pages; the sitemap has 902 URLs. The actual ChatGPT web-fetch service still reports these Arena URLs inaccessible. A successful user-agent probe does not establish connectivity from actual OpenAI source IPs. No confirmed WAF block is available yet. Keep this as a separate unresolved external-access observation until rechecked after deployment; do not disable protection or expose the archive.

Primary reference for crawler distinctions: https://developers.openai.com/api/docs/bots . Private archive, assets and APIs retain their server-side access restrictions and indexing exclusions.

## Publication verification

The owner now authorizes pushing all ready changes. Ready source predecessor: d8beb4a1. The availability change is committed under the subject Hold first Arena page requests through Hostinger cold startup. Deployment status, live cold-start behavior, crawler recheck and preservation readback will be recorded after Hostinger completes. Do not equate a successful push with a completed deployment.
