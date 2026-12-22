# GIS Governance Test Report

## Latest observed CI evidence
Workflow: GIS Governance
Run ID: 50992093948
Job ID: 157424832074
Commit tested: 905cccddc642222bf38c28cc9836db2180fa6704
Result: SUCCESS

Actual runner output:
- npm install: added 23 packages; audited 24 packages; 0 vulnerabilities.
- npm run typecheck: SUCCESS.
- npm run test:governance: 11 tests, 11 passed, 0 failed.
- npm run gis:release-check: GIS release gate PASSED: 5 registry records; no unapproved GIS artifacts.
- npm run build: Vite 7.3.8; built in 982 ms; SUCCESS.

The existing application CI run 50992093957 tested the same commit; typecheck passed and the production build was in progress at report update time. The latest GIS Governance workflow itself completed all five steps successfully, including production build.

## Historical failed attempts
Earlier runs failed before tests because package.json had been overwritten without the app's dependencies (tsc not found). Dependencies were restored. A subsequent governance test run also exposed a missing permission key in the test fixture; the fixture and registry were corrected. The latest run above passes.

## Test coverage actually executed
- Five candidate categories registered and pending.
- UNKNOWN and PROHIBITED permissions denied.
- Administrator-only explicit approval.
- Operation-scoped approval prevents unapproved caching.
- Invalid state transitions rejected.
- Missing ownership/license detected.
- Invalid license URL and missing attribution detected.
- Expired evidence blocks operations.
- Unverified upstream dependencies block approval.
- Pending City dataset blocked by loader.
- Restricted directory artifact rejected by release gate.

These results verify the tested code paths, not legal ownership or source licensing. No real Memphis GIS dataset is APPROVED.
