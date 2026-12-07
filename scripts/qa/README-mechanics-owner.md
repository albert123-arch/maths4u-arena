# Local acceptance: 9231 Mechanics owner chapters

Run from the Arena root with Node 22, an installed Chrome, and the existing Playwright development dependency. The HTTP/browser scripts are fixed to http://127.0.0.1:3160. They must use an isolated test database with both 1.1.0 chapter editions rehearsed and published locally. They use a guest browser, write no student account history, and never log authentication or material-grant tokens. Never point a server used by these tests at a production database.

Use the existing local database/storage runbook to start a test server. Retained task assets must be present in its private test storage; copying only a database does not copy uploaded files. The legacy-assets harness verifies all 55 original bytes and protected solution URLs. It does not seed, repair or delete anything.

```powershell
node --import tsx scripts/qa/mechanics-owner-http.mts projectiles
node --import tsx scripts/qa/mechanics-owner-http.mts equilibrium
node --import tsx scripts/qa/mechanics-owner-browser.mts projectiles
node --import tsx scripts/qa/mechanics-owner-browser.mts equilibrium
node --import tsx scripts/qa/mechanics-owner-practice.mts projectiles
node --import tsx scripts/qa/mechanics-owner-practice.mts equilibrium
node --import tsx scripts/qa/mechanics-owner-boundaries.mts projectiles
node --import tsx scripts/qa/mechanics-owner-boundaries.mts equilibrium
node --import tsx scripts/qa/mechanics-owner-svg.mts
node --import tsx scripts/qa/mechanics-owner-legacy-assets.mts
python scripts/qa/mechanics-owner-prints.py projectiles
python scripts/qa/mechanics-owner-prints.py equilibrium
python content/source/9231-mechanics/projectiles/qa/check_package.py
python content/source/9231-mechanics/equilibrium/qa/check_package.py
python scripts/qa/mechanics-owner-source-preview.py
```

Outputs go to `.local/mechanics-owner-qa`, not into release files. The print checker uses PyMuPDF and Pillow; the source mathematical scripts use SymPy/NumPy/Matplotlib and their supplied browser tests use Python Playwright. These are local QA tools, not new application dependencies. Set `PYTHONUTF8=1` on Windows. The last wrapper changes only the original scripts' browser launcher to an installed Chrome channel; the source tests remain unchanged.

The browser helper blocks foreign network requests. On this workstation it also removes the Kaspersky-injected external head script in the isolated test context, which otherwise produces a foreign hydration mismatch. It leaves actual loopback responses untouched. No antivirus setting or user browser is changed.

For deterministic authoring regeneration, run `python scripts/content/prepare-mechanics-owner.py projectiles --through 8` and `python scripts/content/prepare-mechanics-owner.py equilibrium --through 9`. The separate presentation JSONs typeset declared answers without changing question fingerprints, accepted answers, stored task versions or progress aliases. Run the mathematical checks and native regressions again after any authoring change. Written method marks remain teacher/self-assessed; checking a final answer is not automatic method grading.
