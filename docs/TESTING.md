# Test report

Made by `python3 tests/report.py` (every suite, run once). Re-run it after any change.

| Kind of test | Suites | Checks passed | Failed |
|---|---|---|---|
| 1. Unit tests | 9 | 1617 | 0 |
| 2. Penetration tests | 10 | 2786 | 0 |
| 3. Integration tests | 25 | 5977 | 0 |
| 4. Security tests | 1 | 579 | 0 |
| Component tests (older suites) | 18 | 1538 | 0 |
| 5. Regression (older suites against the saved baseline) | 63 | 12497 | 0 |

**Total: 12497 checks passed, 0 failed.**

## 1. Unit tests

One piece on its own: password hashing, PINs, roles, the Team screen rules, the Finance rules (money arithmetic, numbering, text cleaning), and the Results rules (times, ranking, age groups, awards, waves, reading a results file), and the printing rules (text cleaning, picture and colour limits, filling bibs and certificates, spare bibs, what the public page may tell), the Messages rules (text cleaning, e-mail and chat-link checks, filling templates, CSV safety, who is in an audience), and the Waivers rules (the waiver text and its versions, which answers count as signed, who has signed, the papers to print), and the Reports rules (counts by group, who may run which report, words kept clean, rows cut at 400, a table as a safe CSV file), and the Privacy rules (how a phone number and an e-mail address are hidden, the five reasons, the hourly limit, the contact files as safe CSV, what erasing a person changes and keeps).

| Suite | Passed | Failed |
|---|---|---|
| `unit-auth.mjs` | 125 | 0 |
| `unit-team.mjs` | 249 | 0 |
| `unit-finance.mjs` | 117 | 0 |
| `unit-results.mjs` | 119 | 0 |
| `unit-print.mjs` | 120 | 0 |
| `unit-comms.mjs` | 129 | 0 |
| `unit-waiver.mjs` | 128 | 0 |
| `unit-report.mjs` | 230 | 0 |
| `unit-privacy.mjs` | 400 | 0 |

## 2. Penetration tests

Attacks on logins, tokens, roles, the desk, the page relay, the Finance tab (money, claims, cash, the screens and what they print), the Waves & results tab (results files, placing, fixing, voiding, personal details), the Bibs & certificates tab with the public runner page (designs, pictures, printing, the page's switches, what a stranger can find) the Messages tab (templates, audiences, sending twice, other races, lead and desk logins, hostile text on every screen) and the Waivers tab (hostile texts and names on the screens and the printed papers, recording twice, marking a mistake, other races, lead and desk logins, damaged data) and the Reports tab (forged, old and short tokens, a login that changes role in the middle of a session, the Money report for a lead, other races, odd table names, formulas and hostile words in a CSV file, 1,200 categories, 60 calls at once, no personal details in any table) and the Privacy tab (made-up, old and short tokens, a lead asking for a director's file, another race's rows, hostile names and numbers in files and on the screens, 60 shows at the same moment, a 2,300-row file, one number shared by 205 people, ticking someone else's row, erasing twice, the audit trail never holding a number, an address or a name, nothing deleted); every attack must fail.

| Suite | Passed | Failed |
|---|---|---|
| `pentest.mjs` | 422 | 0 |
| `pentest-ui.mjs` | 131 | 0 |
| `pentest-finance.mjs` | 118 | 0 |
| `pentest-finance-ui.mjs` | 32 | 0 |
| `pentest-results.mjs` | 105 | 0 |
| `pentest-print.mjs` | 135 | 0 |
| `pentest-comms.mjs` | 212 | 0 |
| `pentest-waivers.mjs` | 306 | 0 |
| `pentest-reports.mjs` | 796 | 0 |
| `pentest-privacy.mjs` | 529 | 0 |

## 3. Integration tests

Whole journeys across RaceOS, the Expo desk, the coach pages, Finance (invoice to payment, order to refund, claim to payout, cash), Waves & results (waves to placed runners, results file to board to awards), Bibs & certificates (design, preview, print, public page, certificate) Messages (template to audience to batch to e-mails sent, retry, chat links, history, export) and Waivers (waiver text to versions, who has signed, papers recorded and marked as a mistake, papers printed, a message to the people who have not signed) and Reports (six reports on a real race checked against the Results, Waivers and Finance screens, a second race that must not leak in, tables saved as CSV files and the audit line, sources that cannot be read, a big race, the Reports screens) and Privacy (every list hiding numbers and addresses on every tab and for every role, Show with a reason and the note written first, a detail that goes away by itself, contact files page by page, erasing a person across registrations, Expo runners, volunteers, pacers and a training account, a refresh, a sync and Send to Expo desk that do not bring them back) and Backend loading (the backend file still loads and logs in when the Wix Events module cannot be opened, and only the three Registrations calls say so; when a backend file or a page code is missing the Director page names the file to look at, for one missing file, several at once, empty, cut and older files, hostile method names, and the Director screen shows it escaped; the volunteer, athlete, coach and runner pages say it in plain words with no technical details; the setup guide explains every sentence and the 11 backend files end with the marker it tells you to look for) and Bundles (the 11 files you paste into Wix are made by one build tool: each reads as ES2020, imports no file of ours and only the expected Wix modules, exports what its source exports, ends with its marker, takes in exactly the helper files its source imports, holds no state that two files would have to share, and the tool does the same as the modules it replaces and refuses, loudly, sixteen kinds of input it cannot turn into the same behaviour) and Collections (the 37 database collections the code makes: only Text columns, all four permissions Admin, shared ones agree, every name the code uses is in the list, the guide is exactly what the tool makes from the code) and Failures are answers (on the live site Wix replaces the text of a thrown error with its own, so no backend method throws to the page: a failure is returned as { __rdError: code } by all 11 files whatever they are given, the five page codes turn it into the code the screen knows, and the real sign-in screen with the real page code and the real backend says "Wrong username or password.", the ten-minute lock, and in plain words that Wix could not run the backend; a Show password box) and the Wix publish check (the two rules Wix applies to every code file when you publish, no-undef and no-const-assign, run with ESLint itself over the 11 backend files and the 5 page codes under four settings; the line Wix rejected on 21 November 2026 is rejected at the same place, and the fix is accepted; the code uses no name beyond ES2015 except console, crypto and the page name $w; every page imports only files that exist).

| Suite | Passed | Failed |
|---|---|---|
| `integration-flow.mjs` | 100 | 0 |
| `integration-ui.mjs` | 47 | 0 |
| `expo-int.mjs` | 65 | 0 |
| `scen.mjs` | 97 | 0 |
| `finance.mjs` | 222 | 0 |
| `finance-ui.mjs` | 180 | 0 |
| `results.mjs` | 173 | 0 |
| `results-ui.mjs` | 169 | 0 |
| `print.mjs` | 219 | 0 |
| `print-ui.mjs` | 178 | 0 |
| `runner-ui.mjs` | 99 | 0 |
| `comms.mjs` | 533 | 0 |
| `comms-ui.mjs` | 267 | 0 |
| `waivers.mjs` | 433 | 0 |
| `waivers-ui.mjs` | 309 | 0 |
| `reports.mjs` | 413 | 0 |
| `reports-ui.mjs` | 182 | 0 |
| `privacy.mjs` | 387 | 0 |
| `privacy-ui.mjs` | 241 | 0 |
| `events-lazy.mjs` | 34 | 0 |
| `diagnose-ui.mjs` | 320 | 0 |
| `bundle.mjs` | 315 | 0 |
| `collections.mjs` | 323 | 0 |
| `wixcheck.mjs` | 253 | 0 |
| `wire.mjs` | 418 | 0 |

## 4. Security tests

An audit of every method, Finance, Results, Print, Messages, Waivers, Reports and the public runner page included, against the written role table, secrets, locks and shipped files; the Privacy backend is audited on its own (who may show, export and erase, the note before the detail, the one place a detail leaves, the one thing it deletes).

| Suite | Passed | Failed |
|---|---|---|
| `security.mjs` | 579 | 0 |

## Component tests (older suites)

Each backend method and each screen, one by one; these also form the regression set.

| Suite | Passed | Failed |
|---|---|---|
| `director.mjs` | 212 | 0 |
| `plan.mjs` | 98 | 0 |
| `dash.mjs` | 38 | 0 |
| `ai.mjs` | 77 | 0 |
| `approvals.mjs` | 228 | 0 |
| `training.mjs` | 130 | 0 |
| `director-ui.mjs` | 73 | 0 |
| `plan-ui.mjs` | 51 | 0 |
| `dash-ui.mjs` | 15 | 0 |
| `coaching-ui.mjs` | 15 | 0 |
| `bibs-ai-ui.mjs` | 27 | 0 |
| `training-ui.mjs` | 37 | 0 |
| `training-ai.mjs` | 32 | 0 |
| `approvals-ui.mjs` | 60 | 0 |
| `preview-ui.mjs` | 48 | 0 |
| `pagecode.mjs` | 294 | 0 |
| `ui.mjs` | 45 | 0 |
| `rd-ui.mjs` | 58 | 0 |

## 5. Regression

Every suite that existed before a change must still pass at least as many checks as the saved baseline (`tests/baseline.txt`). A suite that passes fewer, or fails one, is flagged above.

| Suite | Baseline | Now |
|---|---|---|
| `ai.mjs` | 77 | 77 |
| `approvals-ui.mjs` | 60 | 60 |
| `approvals.mjs` | 228 | 228 |
| `bibs-ai-ui.mjs` | 27 | 27 |
| `bundle.mjs` | 315 | 315 |
| `coaching-ui.mjs` | 15 | 15 |
| `collections.mjs` | 323 | 323 |
| `comms-ui.mjs` | 267 | 267 |
| `comms.mjs` | 533 | 533 |
| `dash-ui.mjs` | 15 | 15 |
| `dash.mjs` | 38 | 38 |
| `diagnose-ui.mjs` | 320 | 320 |
| `director-ui.mjs` | 73 | 73 |
| `director.mjs` | 212 | 212 |
| `events-lazy.mjs` | 34 | 34 |
| `expo-int.mjs` | 65 | 65 |
| `finance-ui.mjs` | 180 | 180 |
| `finance.mjs` | 222 | 222 |
| `integration-flow.mjs` | 100 | 100 |
| `integration-ui.mjs` | 47 | 47 |
| `pagecode.mjs` | 294 | 294 |
| `pentest-comms.mjs` | 212 | 212 |
| `pentest-finance-ui.mjs` | 32 | 32 |
| `pentest-finance.mjs` | 118 | 118 |
| `pentest-print.mjs` | 135 | 135 |
| `pentest-privacy.mjs` | 529 | 529 |
| `pentest-reports.mjs` | 796 | 796 |
| `pentest-results.mjs` | 105 | 105 |
| `pentest-ui.mjs` | 131 | 131 |
| `pentest-waivers.mjs` | 306 | 306 |
| `pentest.mjs` | 422 | 422 |
| `plan-ui.mjs` | 51 | 51 |
| `plan.mjs` | 98 | 98 |
| `preview-ui.mjs` | 48 | 48 |
| `print-ui.mjs` | 178 | 178 |
| `print.mjs` | 219 | 219 |
| `privacy-ui.mjs` | 241 | 241 |
| `privacy.mjs` | 387 | 387 |
| `rd-ui.mjs` | 58 | 58 |
| `reports-ui.mjs` | 182 | 182 |
| `reports.mjs` | 413 | 413 |
| `results-ui.mjs` | 169 | 169 |
| `results.mjs` | 173 | 173 |
| `runner-ui.mjs` | 99 | 99 |
| `scen.mjs` | 97 | 97 |
| `security.mjs` | 579 | 579 |
| `training-ai.mjs` | 32 | 32 |
| `training-ui.mjs` | 37 | 37 |
| `training.mjs` | 130 | 130 |
| `ui.mjs` | 45 | 45 |
| `unit-auth.mjs` | 125 | 125 |
| `unit-comms.mjs` | 129 | 129 |
| `unit-finance.mjs` | 117 | 117 |
| `unit-print.mjs` | 120 | 120 |
| `unit-privacy.mjs` | 400 | 400 |
| `unit-report.mjs` | 230 | 230 |
| `unit-results.mjs` | 119 | 119 |
| `unit-team.mjs` | 249 | 249 |
| `unit-waiver.mjs` | 128 | 128 |
| `waivers-ui.mjs` | 309 | 309 |
| `waivers.mjs` | 433 | 433 |
| `wire.mjs` | 418 | 418 |
| `wixcheck.mjs` | 253 | 253 |

## Do the tests really catch mistakes? (mutation spot-checks)

One protection is removed on purpose in a scratch copy; the named suites must fail. KILLED is good, SURVIVED would mean a hole in the tests.

**718 protections removed, 718 caught, 0 not caught.** The first 214 were last run in full for Package 5a; the 103 on Waivers and on the Waiver choice in Messages were run for Package 5b; the 88 on Reports were run for Package 5c; the 105 on Privacy were run for Package 6 (the first run left 9 not caught, so the tests were extended and all 105 are now caught, and three older ones whose lines Package 6 moved were repaired and run again). All 510 were then run together once more on the finished code for the final pack (16 November 2026): 510 caught, none missed. Package 6b (19 November 2026) added 85 more (the wrapper every backend method goes through, the lazy Wix Events load, the on-screen diagnosis of a missing file, the setup guide and its build-report step) and ran those and 208 older ones again: all caught. Package 6c (21 November 2026) added 43 more (the build of one self-contained file per web module, the list of database collections, the new wording of the on-screen diagnosis, the check of a stored password against a fixed answer) and retired 10 that belonged to the old two-file layout; those 43 and 89 older ones that touch the files or tests that changed were run on the finished code: all 132 caught, none missed. Package 6d (22 November 2026) added 8 more (the check Wix runs on every code file when you publish, and the line it rejected) and ran those and the 7 older ones that touch the login code again: all 15 caught, none missed. Package 6e (23 November 2026) added 60 more (a failure answered as a value instead of thrown, the page codes and the sign-in screen that read it, Wix's own error text explained, the Show password box, the guides) and ran those and 56 older ones again (the 16 that sit on lines this package changed, and 40 more picked at random from the older ones in the changed files). The first run of the new ones left 4 not caught (the "server_error" answer of the Privacy and Reports files), so a test was added; all 116 are now caught, none missed. Package 6f (2 December 2026) added 25 more (the check Wix runs on every code file, now run six ways and on a backend with no platform name and no comment for it to read two ways; the pack named on the sign-in screen and in the red sentence; the steps of the upgrade guide) and ran those and 107 older ones again (every older one on the login code, the Director page code, the upgrade guide and the setup guide, and a pick of 19 on the sign-in screen). The first run of the older ones left 3 not caught (checks of the guide's wording that had become too loose when Package 6e added sentences with the same words elsewhere) and 2 whose line no longer matched; the checks were tied to the place that makes each claim, and all 132 are now caught, none missed. The other 586 older ones were not run again for 6f (all caught when last run); to repeat them: `python3 tests/mutants.py --jobs 2`, about 70 minutes.

| Protection removed | Result | Caught by |
|---|---|---|
| shell-believes-desk-answers | KILLED | pentest-ui.mjs: U3 an answer forged by the desk frame is not believed by the RaceOS page |
| desk-believes-any-answer | KILLED | pentest-ui.mjs: U3 an answer forged by another window, by nobody, by the Wix page or by th |
| desk-shows-any-selfie | KILLED | pentest-ui.mjs: U2 proof of who collected (friend name, phone, desk) with the payload make |
| banner-any-address | KILLED | pentest-ui.mjs: U1 no screen turned the payload into a live element, handler, script addre |
| proof-link-any-scheme | KILLED | pentest-ui.mjs: U1 no screen turned the payload into a live element, handler, script addre |
| banner-saved-without-check | KILLED | pentest-ui.mjs: U1 the server refuses the banner address "https://example.com/a.jpg');posi |
| odd-race-data-not-tidied | KILLED | pentest-ui.mjs |
| no-escaping | KILLED | pentest-ui.mjs: U1 no screen turned the payload into a live element, handler, script addre |
| frame-can-set-token | KILLED | pentest-ui.mjs: U3 the page puts its own session token on every call, whatever token the f |
| frame-can-pick-module | KILLED | pentest-ui.mjs: U3 whatever the desk frame asks for goes to the server as an Expo call onl |
| anyone-can-call-through-shell | KILLED | pentest-ui.mjs: U3 a "call" message from the page itself, nowhere or a stranger window mak |
| open-team-from-anyone | KILLED | pentest-ui.mjs: U3 "open-team" from the Wix page, nowhere or a stranger window does nothin |
| csv-formulas-run | KILLED | pentest-ui.mjs: U6 RaceOS: "=1+1" becomes text ("=1+1") |
| csv-formulas-run-desk | KILLED | pentest-ui.mjs: U6 Expo desk: "=1+1" becomes text ("=1+1") |
| pin-stays-after-tab-change | KILLED | pentest-ui.mjs: U5 coming back does not show it again |
| pin-stays-after-logout | KILLED | pentest-ui.mjs: U5 the next login on the same screen is not shown the PIN card of the last |
| login-gate-removed | KILLED | pentest.mjs: A4 60 guesses at one account at the same instant: at most 5 are even looked a |
| coach-login-gate-removed | KILLED | pentest.mjs: A4 60 guesses split between the RaceOS and the coach login: at most 5 are loo |
| athlete-login-gate-removed | KILLED | pentest.mjs: A4 60 PIN guesses at one athlete at the same instant: at most 5 are looked at |
| change-pin-gate-removed | KILLED | pentest.mjs: A4 40 guesses at the old PIN of changePin at the same instant: at most 5 are  |
| setup-key-gate-removed | KILLED | pentest.mjs: H2 40 setup-key guesses at the same instant: at most 10 are looked at (39) |
| reset-keeps-login-slots | KILLED | unit-team.mjs |
| new-password-keeps-login-slots | KILLED | unit-team.mjs |
| good-login-keeps-slots | KILLED | pentest.mjs |
| plan-status-before-login-check | KILLED | security.mjs: S1 RaceOS: the methods that need no login are exactly the expected ones   [g |
| decide-qual-before-login-check | KILLED | security.mjs: S1 RaceOS: the login is the first thing every other method checks: nothing i |
| collections-readable-by-visitors | KILLED | security.mjs: S7 every RaceOS collection can be read, added to, changed and emptied only b |
| viewer-sees-money | KILLED | security.mjs: S3 a viewer cannot even read "budget" items   [wanted not_allowed, got no_ev |
| setup-open-with-placeholder-key | KILLED | security.mjs: S7 RaceOS setup with the placeholder key left in the file refuses everyone,  |
| manage-check-removed | KILLED | security.mjs: S3 RaceOS: lead1 on all 69 methods [saveEvent -> no_event (wanted director_o |
| desk-allowed-in-raceos | KILLED | security.mjs: S3 RaceOS: desk1 on all 69 methods [listEvents -> no error (wanted not_allow |
| expo-lets-everyone-in | KILLED | security.mjs: S3 Expo: lead1 on all 15 methods [enter -> no error (wanted not_allowed); wh |
| double-handover | KILLED | pentest.mjs |
| fin-overpay-allowed | KILLED | finance.mjs: F2 paying more than the balance is refused   [wanted too_much, got no error] |
| fin-lead-sees-all-claims | KILLED | security.mjs: S4 a lead's claim list holds their own claim and not the director's   [got [ |
| fin-lead-edits-others-claims | KILLED | pentest-finance.mjs: FB3 lead two cannot change lead one's claim   [wanted no_item, got no |
| fin-cash-check-removed | KILLED | finance.mjs: F5 spending more cash than the holder has is refused   [wanted not_enough_cas |
| fin-void-deletes-the-row | KILLED | finance.mjs |
| fin-other-race-ids-work | KILLED | pentest-finance.mjs: FB4 an invoice, order, claim or ledger row of the OTHER race, named o |
| fin-session-expiry-fails-open | KILLED | pentest-finance.mjs: FA3 a session with a blank or damaged expiry (10 kinds) is refused by |
| raceos-session-expiry-fails-open | KILLED | pentest-finance.mjs: FA3 a session with a blank or damaged expiry (10 kinds) is refused by |
| expo-session-expiry-fails-open | KILLED | pentest-finance.mjs: FA3 a session with a blank or damaged expiry (10 kinds) is refused by |
| coach-session-expiry-fails-open | KILLED | pentest-finance.mjs: FA3 a session with a blank or damaged expiry (10 kinds) is refused by |
| athlete-session-expiry-fails-open | KILLED | pentest-finance.mjs: FA3 a session with a blank or damaged expiry (10 kinds) is refused by |
| fin-role-check-removed | KILLED | security.mjs: S3 Finance: view1 on all 23 methods [finListClaims -> no_event (wanted not_a |
| fin-director-only-removed | KILLED | security.mjs: S3 Finance: lead1 on all 23 methods [finOverview -> no_event (wanted directo |
| fin-repeat-key-any-login | KILLED | pentest-finance.mjs: FE4 another director using my key gets nothing of mine and makes noth |
| fin-repeat-key-not-checked | KILLED | pentest-finance.mjs: FE3 repeat keys that are too short, too long, hold spaces, "~", "/",  |
| fin-text-not-cleaned | KILLED | unit-finance.mjs: cleanText strips control characters, ignores objects, cuts to length   [ |
| fin-zero-money-allowed | KILLED | unit-finance.mjs: toPaise refuses all 33 odd or hostile amounts (text, commas, symbols, ne |
| fin-choice-from-any-type | KILLED | pentest-finance.mjs: FC3 an order payment given the phase ["advance"] (to pass as a refund |
| fin-claim-owner-from-call | KILLED | pentest-finance.mjs: FC1 a claim raised with its id, race, number, status, approval, owner |
| fin-collections-readable-by-visitors | KILLED | security.mjs: S7 Finance makes its 5 collections on first use, each readable, changeable a |
| fin-write-without-suppress-auth | KILLED | security.mjs: S8 every Finance read and write of a locked collection passes suppressAuth ( |
| fin-page-relay-list-open | KILLED | pentest-finance.mjs |
| fin-void-cash-recheck-removed | KILLED | finance.mjs: F5 two withdrawals of the same person voided at the same moment never leave t |
| fin-refund-over-paid | KILLED | pentest-finance.mjs: FD4 a refund one paisa more than has been paid to that vendor (10010) |
| fin-pay-unapproved-claim | KILLED | pentest-finance.mjs: FB7 a claim that is not approved cannot be paid   [wanted claim_not_a |
| fin-cancel-paid-invoice | KILLED | pentest-finance.mjs: FB7 an invoice that has been paid cannot be cancelled to make the mon |
| fin-screens-no-escaping | KILLED | pentest-finance-ui.mjs: UF1 the seven Finance sections (Summary, Invoices, Orders, Claims, |
| fin-csv-formulas-run | KILLED | pentest-finance-ui.mjs: UF3 not one cell of the exported ledger starts with "=", "+", "-", |
| fin-print-unescaped | KILLED | pentest-finance-ui.mjs: UF2 not one printed page or Word file holds the attack text as mar |
| import-refresh-wipes-bibs | KILLED | director.mjs: wix: a refresh keeps the bib number the team gave (Wix replaces whole rows) |
| res-role-check-removed | KILLED | security.mjs: S3 Results: view1 on all 12 methods [resOverview -> no_event (wanted not_all |
| res-director-only-removed | KILLED | security.mjs: S3 Results: lead1 on all 12 methods [resFormFields -> no_event (wanted direc |
| res-expiry-fails-open | KILLED | pentest-results.mjs: RA3 a session with a blank or damaged expiry (10 kinds) is refused by |
| res-void-deletes-the-result | KILLED | results.mjs: R9 voiding twice is refused   [wanted voided, got no_item] |
| res-void-without-reason | KILLED | results.mjs: R9 voiding needs a reason   [wanted reason_needed, got no error] |
| res-correction-forgets-old-values | KILLED | results-ui.mjs |
| res-correction-writer-from-call | KILLED | security.mjs: S5 a correction sent with "by: boss" and an old date in the call is written  |
| res-waves-overwrite-a-parallel-save | KILLED | pentest-results.mjs: RH2 two directors saving the waves from the same copy at the same mom |
| res-waves-stale-copy-accepted | KILLED | results.mjs: R3 a second person saving from an old copy is told to reload   [wanted change |
| res-assign-without-repeat-guard | KILLED | pentest-results.mjs: RF1 repeat keys that are too short, too long or hold spaces, "~", "/" |
| res-repeat-key-any-login | KILLED | pentest-results.mjs: RF3 the same key from another login gets nothing of mine and makes no |
| res-failed-request-keeps-its-key | KILLED | pentest-results.mjs: RF5 and the key is freed, so a retry is not blocked |
| res-unpaid-runner-placed | KILLED | results.mjs: R4 a runner who has not paid cannot be placed   [wanted not_paid, got no erro |
| res-wave-capacity-not-kept | KILLED | results.mjs: R4 a full wave refuses one more   [wanted wave_full, got no error] |
| res-last-seat-race-not-rechecked | KILLED | pentest-results.mjs: RH4 two runners placed by hand into the one free seat at the same mom |
| res-placing-again-moves-hand-placements | KILLED | unit-results.mjs: U8 with redo, the automatic placements are made again and the manual one |
| res-rank-setting-ignored | KILLED | unit-results.mjs: U6 a runner is ranked on the chip or gun time as chosen, else on the oth |
| res-equal-times-not-shared | KILLED | unit-results.mjs: U6 the same time shares a place and the next place is skipped (1, 2, 2,  |
| res-age-on-birthday-wrong | KILLED | unit-results.mjs: U3 age counts completed years: the day before the birthday is still the  |
| res-age-group-edge | KILLED | unit-results.mjs: U3 a runner is in the band their age falls in, boundaries included   [go |
| res-overall-winners-listed-twice | KILLED | unit-results.mjs: U7 a runner who took an overall place is not in the age-group list again |
| res-year-end-age-rule-ignored | KILLED | unit-results.mjs: U3 the age date is the race day or 31 December of the race year   [got [ |
| res-import-unknown-category | KILLED | pentest-results.mjs: RG1 a file full of markup, formulas, control characters and 400-lette |
| res-import-moves-runner-to-another-category | KILLED | pentest-results.mjs: RD2 a file that puts a registered 10 K runner in the 21 K is refused, |
| res-import-error-repeats-markup | KILLED | pentest-results.mjs: RG1 a file full of markup, formulas, control characters and 400-lette |
| res-setup-questions-carry-answers | KILLED | unit-results.mjs: U5 and nothing a runner answered is copied into that list (a question ma |
| res-collections-readable-by-visitors | KILLED | security.mjs: S7 Results makes its 3 collections on first use, each readable, changeable a |
| res-write-without-suppress-auth | KILLED | security.mjs: S8 every Results read and write of a locked collection passes suppressAuth ( |
| res-page-relay-list-open | KILLED | pentest-results.mjs |
| res-awards-screen-no-escaping | KILLED | results-ui.mjs: U8 the name typed as an HTML picture is shown as text in the awards |
| res-print-unescaped | KILLED | results-ui.mjs: U9 the print-out is titled with the race, and markup in a name is escaped |
| res-csv-formulas-run | KILLED | results-ui.mjs: U9 a name that looks like a formula (= or @) is written with a leading quo |
| res-skip-tick-leaves-save-off | KILLED | results-ui.mjs: U6 ticking "skip lines with problems" turns it on |
| res-lead-offered-the-edit-buttons | KILLED | results-ui.mjs: U10 a lead sees all 15 results and has no Fix or Void |
| res-lead-offered-the-director-sections | KILLED | results-ui.mjs: U1 a lead gets three sections: Results, Awards, Start list   [got ["Result |
| res-import-retry-new-key | KILLED | results-ui.mjs: U6 three quick clicks sent one request, and it carried the same key as the |
| prn-role-check-removed | KILLED | pentest-print.mjs: PA6 made desk staff: the same token is refused at once   [wanted not_al |
| prn-director-only-removed | KILLED | pentest-print.mjs: PB1 lead1 on the 2 director-only methods (save a design, change the swi |
| prn-expiry-fails-open | KILLED | pentest-print.mjs: PA5 a session with a blank or damaged expiry (10 kinds) is refused [prn |
| prn-token-coerced-to-text | KILLED | pentest-print.mjs: PA1 19 altered, cut, doubled, guessed, borrowed (an athlete's) or oddly |
| prn-kind-any | KILLED | pentest-print.mjs: PD5 20 kinds that are not "bib" or "cert" (including "pub", the runner  |
| prn-save-writer-from-call | KILLED | pentest-print.mjs: PD2 the row is the one for this race and this kind, "by" is the person  |
| prn-template-not-cleaned | KILLED | pentest-print.mjs: PD1 a design with extra and borrowed fields is saved with only the know |
| prn-flags-not-cleaned | KILLED | pentest-print.mjs: PD7 switches sent with extra and borrowed fields keep only startList, r |
| prn-lead-can-change-switches | KILLED | pentest-print.mjs: PB1 lead1 on the 2 director-only methods (save a design, change the swi |
| prn-lead-can-save-designs | KILLED | pentest-print.mjs: PB1 lead1 on the 2 director-only methods (save a design, change the swi |
| prn-unpaid-runner-gets-a-bib | KILLED | pentest-print.mjs: PC3 a bib or a certificate of the other race, of a runner who did not f |
| prn-unfinished-runner-gets-a-certificate | KILLED | pentest-print.mjs: PC3 a bib or a certificate of the other race, of a runner who did not f |
| prn-printing-not-noted | KILLED | print.mjs: Q5 a print of three pages is one line in the audit log, written with the first  |
| prn-cursor-unchecked | KILLED | pentest-print.mjs: PE6 a cursor that is negative, fractional, text, NaN, infinite, huge, a |
| prn-category-unchecked | KILLED | pentest-print.mjs: PE7 a category the race does not have, or that is not text, is "bad_cat |
| prn-spares-cap-removed | KILLED | unit-print.mjs: P6 spare bibs: from 1, to not below from, at most 500, whole numbers   [go |
| prn-angle-bracket-not-escaped | KILLED | unit-print.mjs: P1 the five markup characters and the back-tick become entities; non-text  |
| prn-ampersand-not-escaped | KILLED | unit-print.mjs: P1 the five markup characters and the back-tick become entities; non-text  |
| prn-picture-any-host | KILLED | unit-print.mjs: P1 every other address (http, another host, a look-alike host, a user name |
| prn-picture-plain-http | KILLED | unit-print.mjs: P1 every other address (http, another host, a look-alike host, a user name |
| prn-colour-any-text | KILLED | unit-print.mjs: P1 a colour is #rrggbb and nothing else   [got ["#aabbcc","#aabbcc","#abc" |
| prn-long-picture-address-cut | KILLED | unit-print.mjs: P4 a picture address of more than 300 letters is refused, not cut short in |
| prn-placeholders-filled-twice | KILLED | unit-print.mjs: P2 a value that holds {b} is not filled again   [got "SECOND", wanted "{b} |
| prn-spare-numbers-duplicate-real-bibs | KILLED | unit-print.mjs: P6 spare bibs: numbers with no name, leaving out those a runner already ha |
| prn-certificates-without-results-allowed | KILLED | unit-print.mjs: P8 certificates cannot be shown unless results are shown   [got "", wanted |
| prn-damaged-switches-read-as-on | KILLED | pentest-print.mjs: PC1 a design and switches saved on race A are not on race B (it still h |
| prn-search-one-letter | KILLED | unit-print.mjs: P9 fewer than three letters is not a search   [got [false,4,true,true,fals |
| prn-search-no-cap | KILLED | unit-print.mjs: P9 at most ten runners are listed for a name, and the page is told there a |
| prn-unpaid-runner-listed-publicly | KILLED | unit-print.mjs: P9 the index holds each paid runner with a bib, and each result (a result  |
| prn-result-shown-with-switch-off | KILLED | unit-print.mjs: P9 with results off, no result and no certificate is told   [got ["Wave 1" |
| prn-start-shown-with-switch-off | KILLED | unit-print.mjs: P9 with the start list off, the start is not told   [got [{"wave":"Wave 1" |
| prn-certificate-offered-with-switch-off | KILLED | unit-print.mjs: P9 with results off, no result and no certificate is told   [got ["Wave 1" |
| run-hidden-race-shows | KILLED | pentest-print.mjs: PG4 20 kinds of race that is not showing (every switch off, deleted, no |
| run-certificate-without-switches | KILLED | pentest-print.mjs: PG7 start list only: the runner is found with a start and no result, an |
| run-question-length-unchecked | KILLED | pentest-print.mjs: PG3 a question that is not text, or is longer than 200 letters, is "bad |
| run-memory-never-expires | KILLED | print.mjs: Q8 half a minute later it is, with the new place   [got ["0:56:20",3], wanted [ |
| run-search-writes-a-note | KILLED | pentest-print.mjs: PG5b the first probes (102 questions and requests) wrote nothing at all |
| run-page-names-not-escaped | KILLED | runner-ui.mjs: V3 and shown exactly as typed, as text |
| run-certificate-frame-not-sandboxed | KILLED | runner-ui.mjs: V5 it is drawn in a frame that is allowed to do nothing |
| run-double-press-asks-twice | KILLED | runner-ui.mjs: V9 pressing "Find me" twice at once asks the server once   [got 2, wanted 1 |
| run-page-relay-list-open | KILLED | pagecode.mjs: Runner page code: "prnBibs" is refused, never run |
| prn-page-relay-list-open | KILLED | pagecode.mjs: Print branch: "login" is refused (only the six print methods go through) |
| prn-preview-frame-not-sandboxed | KILLED | print-ui.mjs: U2 the preview is in a frame that is allowed to do nothing (sandbox with no  |
| prn-lead-offered-the-design-editor | KILLED | print-ui.mjs: U1 a lead gets two sections, no "Runner page"   [got ["Bibs","Certificates", |
| prn-print-skips-the-save | KILLED | print-ui.mjs: U5 printing saves the design on screen first, then asks for the bibs   [got  |
| prn-who-heading-unescaped | KILLED | print-ui.mjs: U3 and when the card is drawn again from the preview that is still held, the |
| prn-collection-made-for-outsiders | KILLED | security.mjs: S7 not one visitor, fake login, athlete or staff login of the wrong kind (13 |
| prn-update-without-suppressauth | KILLED | security.mjs: S8 every Print read and write of a locked collection passes suppressAuth (th |
| run-backend-deletes-a-row | KILLED | security.mjs: S4 and looking at the public page writes nothing (1 writes) |
| cm-role-check-removed | KILLED | security.mjs: S3 Messages: view1 on all 12 methods [cmOverview -> no_event (wanted not_all |
| cm-director-only-removed | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmSaveSettings -> no_event (wanted dir |
| cm-expiry-fails-open | KILLED | pentest-comms.mjs: MA cmAudience: 28 kinds of wrong or damaged login are all refused as "n |
| cm-token-coerced-to-text | KILLED | pentest-comms.mjs: MA cmAudience: 28 kinds of wrong or damaged login are all refused as "n |
| cm-lead-can-send | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmSend -> no_event (wanted director_on |
| cm-lead-can-save-templates | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmSaveTemplate -> no_event (wanted dir |
| cm-lead-can-export | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmExport -> no_event (wanted director_ |
| cm-lead-can-open-links | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmLinks -> no_event (wanted director_o |
| cm-lead-can-prepare | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmPrepare -> no_event (wanted director |
| cm-lead-can-send-test-email | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmTest -> no_event (wanted director_on |
| cm-lead-can-mark | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmMark -> no_event (wanted director_on |
| cm-lead-can-change-settings | KILLED | security.mjs: S3 Messages: lead1 on all 12 methods [cmSaveSettings -> no_event (wanted dir |
| cm-collection-made-for-outsiders | KILLED | security.mjs: S7 not one visitor, fake login, athlete or staff login of the wrong kind (13 |
| cm-update-without-suppressauth | KILLED | security.mjs: S8 every Messages read and write of its locked collection passes suppressAut |
| cm-backend-deletes-a-row | KILLED | security.mjs: S8 nothing in Messages removes a row: a template is archived, a batch is a n |
| cm-log-row-holds-text | KILLED | security.mjs: S8 the log row of a person (written in the two places that send or mark) and |
| cm-writer-taken-from-call | KILLED | security.mjs: S5 a template saved with "by: boss" and an old date in the call is written,  |
| cm-address-in-the-export-note | KILLED | security.mjs: S4 Privacy: not one of 61 answers holds a raw phone number or e-mail address |
| cm-test-address-kept-in-the-log | KILLED | security.mjs: S6 the Messages change notes and everything kept in its collection (template |
| cm-send-claim-not-unique | KILLED | comms.mjs: K8 a log row is the batch, the person's id, the template, the state and who pre |
| cm-send-deadline-ignored | KILLED | comms.mjs: K8 a call that runs out of time stops starting new people (10 of 10 sent) and s |
| cm-send-never-stops-on-failures | KILLED | comms.mjs: K8 when nothing is accepted the call stops after the first few (10 failed of 10 |
| cm-unsubscribed-still-counted-as-sent | KILLED | comms.mjs: K8 ten people go out in one call: nine e-mails sent, one left out because that  |
| cm-send-whatsapp-batch-allowed | KILLED | comms.mjs: K8 a WhatsApp batch cannot be sent as e-mail   [wanted wrong_channel, got no er |
| cm-links-for-email-batch-allowed | KILLED | comms.mjs: K11 an e-mail batch has no links   [wanted wrong_channel, got no error] |
| cm-marks-for-email-batch-allowed | KILLED | comms.mjs: K11 an e-mail batch cannot be marked   [wanted wrong_channel, got no error] |
| cm-send-without-wix-email-set-up | KILLED | comms.mjs: K8 with no Wix e-mail named a send is refused   [wanted no_email_id, got no err |
| cm-prepare-key-clash-allowed | KILLED | comms.mjs: K7 the same key with another template is refused   [wanted key_in_use, got no e |
| cm-prepare-empty-audience-allowed | KILLED | comms.mjs: K7 a wrong request is refused (empty_audience): {"aud":{"who":"runners","pay":" |
| cm-prepare-no-size-limit | KILLED | comms.mjs: K10 a batch of more than 5000 is refused   [wanted too_many, got no error] |
| cm-prepare-archived-template-allowed | KILLED | comms.mjs: K7 an archived template cannot be sent   [wanted template_archived, got no erro |
| cm-prepare-wrong-kind-of-template-allowed | KILLED | comms.mjs: K7 a wrong request is refused (template_mismatch): {"tplId":"volunteer"}   [wan |
| cm-prepare-without-race-link | KILLED | comms.mjs: K7 a template that uses the race link cannot be sent while the race has no link |
| cm-batch-of-another-race | KILLED | comms.mjs: K14 a batch row that names another race is refused   [wanted no_batch, got no e |
| cm-registrations-of-another-race | KILLED | comms.mjs: K14 a person of another race in a stored list is skipped: nothing is sent to th |
| cm-volunteers-of-another-race | KILLED | comms.mjs: K14 a volunteer of another race in a stored list has no name and no link   [got |
| cm-mark-person-outside-the-batch | KILLED | comms.mjs: K11 a person who is not in the batch cannot be marked   [wanted not_in_batch, g |
| cm-mark-any-status | KILLED | pentest-comms.mjs: ME and the values that were accepted were legal ones, for fields that t |
| cm-mark-list-unchecked | KILLED | pentest-comms.mjs: ME and the values that were accepted were legal ones, for fields that t |
| cm-test-email-limit-loosened | KILLED | comms.mjs: K13 the sixth test within an hour is refused   [wanted too_many_tests, got no e |
| cm-test-email-refused-tries-count | KILLED | pentest-comms.mjs: MH with five old tests and six refused ones in the books, a new test go |
| cm-contact-name-starts-a-formula | KILLED | comms.mjs: K8 a contact is never given a name that starts like a formula |
| cm-export-not-noted | KILLED | security.mjs: S6 control: the Messages changes made above (settings, a template, batches p |
| cm-whatsapp-links-not-noted | KILLED | security.mjs: S6 control: the Messages changes made above (settings, a template, batches p |
| cm-sending-not-noted | KILLED | security.mjs: S6 control: the Messages changes made above (settings, a template, batches p |
| cm-batch-not-noted | KILLED | security.mjs: S5 a batch prepared with "by: boss" and an old date in the call is written,  |
| cm-angle-brackets-kept-in-names | KILLED | unit-comms.mjs: M1 a line: line breaks and control characters become spaces, no angle brac |
| cm-angle-brackets-kept-in-messages | KILLED | unit-comms.mjs: M1 a body: lines kept, runs of blank lines and spaces cut, no angle bracke |
| cm-csv-formulas-run | KILLED | unit-comms.mjs: M12 a cell that would start a formula (= + - @, even after spaces, a tab o |
| cm-csv-cells-unquoted | KILLED | unit-comms.mjs: M12 a cell that would start a formula (= + - @, even after spaces, a tab o |
| cm-csv-quote-not-doubled | KILLED | unit-comms.mjs: M12 every cell is quoted, a quote is doubled, line breaks become spaces, n |
| cm-email-address-unchecked | KILLED | unit-comms.mjs: M2 a list of addresses, a name with the address, a quote, a bracket, a spa |
| cm-link-plain-http | KILLED | unit-comms.mjs: M4 another scheme, a user name, a space, a quote, a bracket, a line break, |
| cm-whatsapp-link-any-number | KILLED | unit-comms.mjs: M3 only digits make a chat address: a plus, a space, a letter, too short,  |
| cm-whatsapp-number-no-length-check | KILLED | unit-comms.mjs: M3 a number that cannot be a mobile one (a landline, too short, too long,  |
| cm-unknown-placeholder-allowed | KILLED | unit-comms.mjs: M7 a placeholder that the kind does not have is refused (a typo would go t |
| cm-audience-unknown-choices-allowed | KILLED | unit-comms.mjs: M10 an audience that is not an object, has a key or a choice it does not k |
| cm-unpaid-runners-by-default | KILLED | unit-comms.mjs: M10 runners: paid ones, whatever else, unless the audience says more   [go |
| cm-already-sent-filter-off | KILLED | unit-comms.mjs: M10 "not yet sent" leaves out those who have had the template; the list of |
| cm-failure-reason-keeps-address | KILLED | unit-comms.mjs: M11 a reason for the log has no address, long number, quote or tag in it,  |
| cm-ui-chat-link-unchecked | KILLED | comms-ui.mjs: U13 four links that are not WhatsApp links are not made into links   [got 25 |
| cm-ui-names-unescaped | KILLED | comms-ui.mjs: U20 the first screen, with markup in every name, label, subject and message  |
| cm-ui-lead-offered-sending | KILLED | comms-ui.mjs: U1 a lead gets three sections, no "Settings"   [got ["Send","History","Templ |
| cm-ui-sending-goes-on-after-race-switch | KILLED | comms-ui.mjs: U10 changing the race while on another tab stops the sending too: at most th |
| cm-ui-double-press-prepares-twice | KILLED | comms-ui.mjs: U9 and pressing it anyway asks the server for nothing   [got 6, wanted 5] |
| cm-page-relay-list-open | KILLED | pagecode.mjs: Messages branch: "login" is refused (only the twelve Messages methods go thr |
| wv-role-check-removed | KILLED | security.mjs: S3 Waivers: view1 on all 9 methods [wvOverview -> no_event (wanted not_allow |
| wv-director-only-removed | KILLED | security.mjs: S3 Waivers: lead1 on all 9 methods [wvSaveText -> no_event (wanted director_ |
| wv-expiry-fails-open | KILLED | pentest-waivers.mjs: WA wvList: 29 kinds of wrong or damaged login are all refused as "not |
| wv-token-coerced-to-text | KILLED | pentest-waivers.mjs: WA wvList: 29 kinds of wrong or damaged login are all refused as "not |
| wv-lead-can-save-text | KILLED | security.mjs: S3 Waivers: lead1 on all 9 methods [wvSaveText -> no_event (wanted director_ |
| wv-lead-can-save-settings | KILLED | security.mjs: S3 Waivers: lead1 on all 9 methods [wvSaveSettings -> no_event (wanted direc |
| wv-lead-can-void | KILLED | security.mjs: S3 Waivers: lead1 on all 9 methods [wvVoid -> no_event (wanted director_only |
| wv-collection-made-for-outsiders | KILLED | security.mjs: S7 not one visitor, fake login, athlete or staff login of the wrong kind (13 |
| wv-collection-made-for-wrong-kinds | KILLED | security.mjs: S7 not one visitor, fake login, athlete or staff login of the wrong kind (13 |
| wv-update-without-suppressauth | KILLED | security.mjs: S8 every Waivers read and write of its locked collection passes suppressAuth |
| wv-record-insert-without-suppressauth | KILLED | security.mjs: S8 every Waivers read and write of its locked collection passes suppressAuth |
| wv-backend-deletes-a-row | KILLED | security.mjs: S8 nothing in Waivers removes a row: a text is a new version, a mistake is m |
| wv-writer-taken-from-call | KILLED | security.mjs: S5 a text saved with "by: boss" and an old date in the call is written, and  |
| wv-note-in-the-change-notes | KILLED | security.mjs: S6 and no name of a person is kept: a record holds a registration id, the ki |
| wv-reason-in-the-change-notes | KILLED | pentest-waivers.mjs: WF the audit trail never holds what a note or a reason said (28 rows) |
| wv-name-in-the-change-notes | KILLED | security.mjs: S6 and no name of a person is kept: a record holds a registration id, the ki |
| wv-record-already-check-removed | KILLED | waivers.mjs: V6 recording the same paper again changes nothing   [got {"recorded":1,"alrea |
| wv-record-any-version | KILLED | waivers.mjs: V6 a runner's paper is for a saved version: undefined   [wanted wv_bad_versio |
| wv-record-other-race-allowed | KILLED | pentest-waivers.mjs: WC the runners of race B, recorded in race A, are "unknown" and nothi |
| wv-record-unpaid-allowed | KILLED | waivers.mjs: V6 a runner of another race, a made-up id, an unpaid runner and a volunteer a |
| wv-record-declined-volunteer-allowed | KILLED | waivers.mjs: V6 a paper for a volunteer (the version is the volunteer waiver's); a decline |
| wv-record-no-id-limit | KILLED | pentest-waivers.mjs: WE wvRecord.ids: 18 wrong values are all refused as wv_bad_ids (["a", |
| wv-record-id-type-unchecked | KILLED | pentest-waivers.mjs: WE wvRecord.ids: 18 wrong values are all refused as wv_bad_ids ([1]-> |
| wv-record-row-not-unique | KILLED | pentest-waivers.mjs: WD the record says who really made it, when, for whom and which versi |
| wv-record-failed-write-counted-as-done | KILLED | pentest-waivers.mjs: WK two writes fail: three papers are recorded, none is called "alread |
| wv-record-failed-write-lost | KILLED | pentest-waivers.mjs: WK two writes fail: three papers are recorded, none is called "alread |
| wv-record-budget-ignored | KILLED | waivers.mjs: V6 a call that takes too long stops and hands back the people it did not do ( |
| wv-record-no-cap-per-person | KILLED | pentest-waivers.mjs: WI the tenth is "full": nothing is written   [got {"recorded":0,"alre |
| wv-record-not-noted | KILLED | security.mjs: S5 a paper recorded by a lead with "by: boss" in the call is written, and no |
| wv-save-text-stale-allowed | KILLED | waivers.mjs: V3 a text saved on top of a version that does not exist is out of date   [wan |
| wv-save-text-same-allowed | KILLED | waivers.mjs: V3 the same text again is not a new version   [wanted wv_same, got no error] |
| wv-save-text-no-cap | KILLED | waivers.mjs: V3 there is room for 60 versions   [wanted wv_too_many, got no error] |
| wv-save-text-overwrites | KILLED | pentest-waivers.mjs: WH ten directors save a text at the same moment: one wins, nine are t |
| wv-save-text-base-unchecked | KILLED | pentest-waivers.mjs: WE wvSaveText.base: 13 wrong values are all refused as wv_bad_version |
| wv-save-text-not-noted | KILLED | security.mjs: S5 a text saved with "by: boss" and an old date in the call is written, and  |
| wv-settings-partial-allowed | KILLED | waivers.mjs: V4 all four parts must be sent (question is missing)   [wanted wv_bad_setting |
| wv-settings-not-noted | KILLED | security.mjs: S6 control: the Waivers changes made above (a text, the setup, papers record |
| wv-void-twice-allowed | KILLED | waivers.mjs: V7 a record can be marked once   [wanted wv_voided, got no error] |
| wv-void-any-kind-of-row | KILLED | waivers.mjs: V7 only a paper that was recorded can be marked: ver~i13~000001   [wanted wv_ |
| wv-void-other-race | KILLED | pentest-waivers.mjs: WC a record of race B cannot be marked as a mistake from race A   [wa |
| wv-void-without-reason | KILLED | waivers.mjs: V7 a reason is needed: ""   [wanted wv_bad_reason, got no error] |
| wv-void-reason-unbounded | KILLED | pentest-waivers.mjs: WE wvVoid.reason: 10 wrong values are all refused as wv_bad_reason (s |
| wv-void-not-noted | KILLED | waivers.mjs: V7 each mark is noted without the reason or any name |
| wv-list-filter-unchecked | KILLED | pentest-waivers.mjs: WE wvList.filter: 22 wrong values are all refused as wv_bad_filter (" |
| wv-list-page-too-big | KILLED | pentest-waivers.mjs: WI the list pages through 1,200 people in 12 pages of at most 100, ea |
| wv-records-other-race | KILLED | pentest-waivers.mjs: WC the records of a runner of race B, asked in race A: no such person |
| wv-records-unpaid-person | KILLED | waivers.mjs: V8 a runner who has not paid   [wanted wv_no_item, got no error] |
| wv-sheet-copies-unbounded | KILLED | pentest-waivers.mjs: WE wvSheet.copies: 12 wrong values are all refused as wv_bad_copies ( |
| wv-sheet-forms-chunk-too-big | KILLED | pentest-waivers.mjs: WI 30 pages of the longest text, one for each person, are the most on |
| wv-sheet-copies-on-a-list | KILLED | pentest-waivers.mjs: WD copies without blank pages is refused   [wanted wv_bad_copies, got |
| wv-sheet-not-noted | KILLED | waivers.mjs: V8 printing is noted once for a whole job, not for each piece   [got [], want |
| wv-title-not-text-allowed | KILLED | pentest-waivers.mjs: WE wvSaveText.title: 13 wrong values are all refused as wv_bad_text ( |
| wv-unknown-placeholder-allowed | KILLED | unit-waiver.mjs: W1 a word in curly brackets that is not listed is refused (a typing slip  |
| wv-text-too-long-cut-silently | KILLED | unit-waiver.mjs: W1 one character too many is refused, never silently cut   [got ["","wv_t |
| wv-title-too-long-cut-silently | KILLED | unit-waiver.mjs: W1 one character too many is refused, never silently cut   [got ["wv_too_ |
| wv-settings-unknown-keys-allowed | KILLED | unit-waiver.mjs: W3 any key that is not one of the four is refused, the prototype ones too |
| wv-settings-version-out-of-range | KILLED | unit-waiver.mjs: W3 a version must be a whole number from 1 to the latest saved (1 when no |
| wv-settings-accept-unbounded | KILLED | unit-waiver.mjs: W3 a setup that is not an object, a question that is not text, answers th |
| wv-any-answer-counts-as-signed | KILLED | unit-waiver.mjs: W4 anything else, an empty answer and something that is not text is not s |
| wv-empty-answer-counts-as-signed | KILLED | unit-waiver.mjs: W4 anything else, an empty answer and something that is not text is not s |
| wv-older-counts-as-signed | KILLED | unit-waiver.mjs: W8 a signature of a version below the lowest that counts is "older"   [go |
| wv-lowest-version-wins | KILLED | unit-waiver.mjs: W8 the best way wins: the highest version   [got {"state":"signed","ver": |
| wv-voided-record-counts-for-runner | KILLED | unit-waiver.mjs: W8 a voided record does not count   [got "signed", wanted "none"] |
| wv-voided-record-counts-for-volunteer | KILLED | unit-waiver.mjs: W9 a voided paper does not   [got "signed", wanted "none"] |
| wv-record-with-unreadable-version-counts | KILLED | unit-waiver.mjs: W7 records are in the order they were made (by time, then by id)   [got [ |
| wv-damaged-row-ids-reused | KILLED | unit-waiver.mjs: W16 the next number is the first whose row id is not used: a damaged row, |
| wv-next-record-number-reused | KILLED | unit-waiver.mjs: W16 the next number is the first whose row id is not used: a damaged row, |
| wv-next-record-number-no-cap | KILLED | unit-waiver.mjs: W16 nine records use all the numbers; a gap is filled first   [got [10,1] |
| wv-next-version-number-reused | KILLED | unit-waiver.mjs: W16 the next text takes the first number after the latest that can be rea |
| wv-unreadable-volunteer-version-is-zero | KILLED | unit-waiver.mjs: W6 "v2" and 2 are the number 2; anything that is not a version of up to f |
| wv-declined-volunteers-asked | KILLED | unit-waiver.mjs: W10 and of volunteers who have not been declined   [got ["a","b","c","d"] |
| wv-unpaid-runners-asked | KILLED | unit-waiver.mjs: W10 a waiver is asked of runners who have paid   [got ["r1","r2","r3",nul |
| wv-list-bib-search-off | KILLED | unit-waiver.mjs: W11 by category (however it is written), by part of a name, by bib   [got |
| wv-list-category-filter-off | KILLED | unit-waiver.mjs: W11 by category (however it is written), by part of a name, by bib   [got |
| wv-todo-leaves-out-older | KILLED | unit-waiver.mjs: W11 signed; only an older version; not signed at all; and "still to sign" |
| wv-blank-copies-unbounded | KILLED | unit-waiver.mjs: W12 copies of a blank paper: at least 1, at most 50   [got [3,1,99,1,1],  |
| wv-person-line-holds-phone | KILLED | security.mjs: S4 a director's seven answers (overview, text, two lists, the records of a p |
| wv-form-answers-listed | KILLED | security.mjs: S4 a director's seven answers (overview, text, two lists, the records of a p |
| wv-paper-runner-name-unescaped | KILLED | pentest-waivers.mjs: WF the printout holds only plain page parts and classes: no script, p |
| wv-paper-volunteer-name-unescaped | KILLED | pentest-waivers.mjs: WF two hostile volunteers: two clean papers   [got [["<img>","img@src |
| wv-paper-category-unescaped | KILLED | pentest-waivers.mjs: WF the printout holds only plain page parts and classes: no script, p |
| wv-paper-text-unescaped | KILLED | pentest-waivers.mjs: WF the printout holds only plain page parts and classes: no script, p |
| wv-paper-title-unescaped | KILLED | pentest-waivers.mjs: WF the printout holds only plain page parts and classes: no script, p |
| wv-paper-race-line-unescaped | KILLED | pentest-waivers.mjs: WF the printout holds only plain page parts and classes: no script, p |
| wv-list-name-unescaped | KILLED | pentest-waivers.mjs: WF the sign-in list holds nothing that could run either   [got ["<scr |
| wv-volunteer-waiver-filled-in | KILLED | unit-waiver.mjs: W16 a volunteer paper says the race name and the volunteer name as typed |
| cm-waiver-audience-filter-off | KILLED | unit-comms.mjs: M10 by waiver: signed, or not signed; a person whose waiver is not known ( |
| cm-waiver-choice-unchecked | KILLED | unit-comms.mjs: M10 a waiver choice that is not exactly "any", "signed" or "unsigned" is r |
| cm-waiver-label-missing | KILLED | unit-comms.mjs: M10 the waiver choice in words; a choice that is not one of the two says n |
| cm-waiver-older-counts-as-signed | KILLED | comms.mjs: K16 when the newest text is the one that counts, those who signed the first are |
| cm-waiver-runners-not-read | KILLED | comms.mjs: K16 before the race has a waiver nobody has signed: "signed" reaches nobody, "n |
| cm-waiver-volunteers-not-read | KILLED | comms.mjs: K16 volunteers: one has signed (a paper); of the three who have not, one is app |
| wv-page-relay-list-open | KILLED | pagecode.mjs: Waivers branch: "login" is refused (only the nine Waivers methods go through |
| cm-ui-waiver-sent-when-not-asked | KILLED | comms-ui.mjs: U2 the first question to the server is the whole race, paid runners   [got { |
| wv-ui-void-without-second-click | KILLED | waivers-ui.mjs: U7 the first press on "Mark as a mistake" asks "Sure?" |
| wv-ui-name-unescaped-in-list | KILLED | waivers-ui.mjs: U2 "Still to sign" is all ten, in bib order, the one with no bib last; the |
| wv-ui-tick-label-unescaped | KILLED | waivers-ui.mjs: U11 the status screen made no picture, no script and no handler from it    |
| wv-ui-note-unescaped-in-records | KILLED | waivers-ui.mjs: U11 nor did the records panel   [got [null,2,4], wanted [null,0,0]] |
| wv-ui-void-reason-unescaped | KILLED | waivers-ui.mjs: U11 nor did the records panel   [got [null,1,2], wanted [null,0,0]] |
| wv-ui-text-unescaped-in-the-box | KILLED | waivers-ui.mjs: U11 a text typed into the box, with the end of the box and a picture insid |
| wv-ui-version-title-unescaped | KILLED | waivers-ui.mjs: U11 nor the text screen (title, text, versions, volunteer waiver)   [got [ |
| wv-ui-record-sends-no-version | KILLED | waivers-ui.mjs: U6 for the runner, with the note and version 1   [got ["runners",["REG~i10 |
| wv-ui-record-never-stops-resending | KILLED | waivers-ui.mjs: U6 a server that records nobody and gives everybody back is asked once, no |
| rp-staff-gate-open | KILLED | reports.mjs: Q1 rpCsv is not for a view1   [wanted not_allowed, got no error] |
| rp-money-open-to-leads | KILLED | reports.mjs: Q1 rpRun: a lead cannot run the Money report   [wanted director_only, got no  |
| rp-run-money-open-to-leads | KILLED | reports.mjs: Q1 rpRun: a lead cannot run the Money report   [wanted director_only, got no  |
| rp-csv-money-open-to-leads | KILLED | reports.mjs: Q1 rpCsv: a lead cannot run the Money report   [wanted director_only, got no  |
| rp-session-never-expires | KILLED | reports.mjs: Q1 rpCsv: a session that has run out, has no date or belongs to nobody is not |
| rp-session-garbage-expiry-passes | KILLED | pentest-reports.mjs: RA rpCsv: a session that has no end is not a login   [wanted not_logg |
| rp-token-printed-as-text | KILLED | pentest-reports.mjs: RE every value of the wrong kind in token, ev, report or table is ref |
| rp-short-token-looked-up | KILLED | pentest-reports.mjs: RA rpCsv: a session that is stored under a token of ten characters is |
| rp-staff-row-gone-still-in | KILLED | pentest-reports.mjs: RA rpCsv: a session that belongs to nobody is not a login   [wanted n |
| rp-user-name-case-sensitive | KILLED | reports.mjs |
| rp-raw-error-leaves | KILLED | pentest-reports.mjs: RE a whole argument of the wrong kind is "not_logged_in", or "server_ |
| rp-csv-save-not-audited | KILLED | reports.mjs: Q10 every file saved wrote one line to the audit trail   [got 0, wanted 22] |
| rp-audit-counts-tables-not-rows | KILLED | reports.mjs: Q10 in order   [got ["reg / summary · 6 rows","reg / cats · 6 rows","reg / ge |
| rp-run-writes-a-note | KILLED | reports.mjs: Q1 nothing was written by any refused call   [got "[[\"ExpoSessions\",[[\"i7\ |
| rp-unread-not-named | KILLED | reports.mjs: Q11 volunteers: shifts that cannot be read are named; nothing is shown as a r |
| rp-core-read-failure-hidden | KILLED | reports.mjs: Q11 reg without the registrations is "server_error" and nothing else [got ] |
| rp-csv-any-table-will-do | KILLED | reports.mjs: Q10 a table that is not there is refused   [wanted rp_bad_table, got no error |
| rp-csv-table-name-unchecked | KILLED | reports.mjs: Q1 a table that is not a name comes before the race   [wanted rp_bad_table, g |
| rp-race-out-carries-whole-row | KILLED | reports.mjs: Q2 the race carries its id, name, date and venue and nothing else   [got ["_i |
| rp-list-carries-login-name | KILLED | pentest-reports.mjs: RM and no password, token, session or user name |
| rp-lib-lead-list-has-money | KILLED | unit-report.mjs: R1 a lead may run five: not Money   [got ["reg","race","vol","waiver","ms |
| rp-lib-money-needs-staff-only | KILLED | unit-report.mjs: R1 only Money is for directors   [got [], wanted ["money"]] |
| rp-lib-csv-formula-open | KILLED | unit-report.mjs: R8 a word starting with = gets a ", a loss stays a number   [got "\"=1+1\ |
| rp-lib-csv-header-raw | KILLED | unit-report.mjs: R8 the header: every label quoted   [got "Name,Rupees,Count,Rate %", want |
| rp-lib-csv-nan-as-text | KILLED | unit-report.mjs: R8 a number that is not a number is an empty cell, never NaN or Infinity; |
| rp-lib-csv-rupees-no-decimals | KILLED | unit-report.mjs: R8 a word starting with = gets a ", a loss stays a number   [got "\"'=1+1 |
| rp-lib-csv-percent-no-decimal | KILLED | unit-report.mjs: R8 a word starting with = gets a ", a loss stays a number   [got "\"'=1+1 |
| rp-lib-csv-lines-end-lf | KILLED | unit-report.mjs: R8 the header: every label quoted   [got "\"Name\",\"Rupees\",\"Count\",\ |
| rp-lib-word-keeps-email | KILLED | unit-report.mjs: R2 sizes in the order of a size chart, "m" and "M" together, a phone numb |
| rp-lib-word-keeps-phone | KILLED | unit-report.mjs: R4 a role that looks like a phone number is "Other"   [got [], wanted [1, |
| rp-lib-word-not-cut | KILLED | unit-report.mjs: R2 a word is cut at 60 characters; a long size is "Other" |
| rp-lib-size-long-text-kept | KILLED | unit-report.mjs: R2 a word is cut at 60 characters; a long size is "Other" |
| rp-lib-size-without-letter-kept | KILLED | unit-report.mjs: R2 a size that is not a size is never shown: 42   [got [["42",1,1,0],["To |
| rp-lib-size-digit-run-kept | KILLED | unit-report.mjs: R2 a size that is not a size is never shown: ab12345   [got [["ab12345",1 |
| rp-lib-other-size-not-last | KILLED | unit-report.mjs: R2 sizes with letters stay, digits only are "Other"   [got ["3XL","Other" |
| rp-lib-rows-not-capped | KILLED | unit-report.mjs: R2 past 400 rows a table is cut, the totals row stays and counts every ro |
| rp-lib-cap-loses-total | KILLED | unit-report.mjs: R2 past 400 rows a table is cut, the totals row stays and counts every ro |
| rp-lib-cap-note-missing | KILLED | unit-report.mjs: R2 past 400 rows a table is cut, the totals row stays and counts every ro |
| rp-lib-cap-size | KILLED | unit-report.mjs: R2 past 400 rows a table is cut, the totals row stays and counts every ro |
| rp-lib-total-misses-last-column | KILLED | unit-report.mjs: R2 the totals row   [got ["Total",9,8], wanted ["Total",9,8,1]] |
| rp-lib-unpaid-counted-paid | KILLED | unit-report.mjs: R2 how many registered, paid and not paid   [got [["Registered",9],["Paid |
| rp-lib-exact-age-as-group | KILLED | unit-report.mjs: R2 age groups from a date of birth on race day or a declared age; the oth |
| rp-lib-category-not-cleaned | KILLED | unit-report.mjs: R2 a word is cut at 60 characters; a long size is "Other" |
| rp-lib-day-in-utc | KILLED | unit-report.mjs: R2 days are Indian days (20:00 UTC is the next morning), with the total s |
| rp-lib-median-takes-upper | KILLED | unit-report.mjs: R3 fastest, median and slowest of those with a time (an even count: the m |
| rp-lib-times-of-all-statuses | KILLED | unit-report.mjs: R3 fastest, median and slowest of those with a time (an even count: the m |
| rp-lib-finish-rate-counts-dns | KILLED | unit-report.mjs: R3 finishers, DNF, DNS, DSQ and the finish rate (DNS and DSQ left out of  |
| rp-lib-hours-not-capped | KILLED | unit-report.mjs: R4 roles: "Marshal" and "marshal" together; declined places and places on |
| rp-lib-declined-places-taken | KILLED | unit-report.mjs: R4 roles: "Marshal" and "marshal" together; declined places and places on |
| rp-lib-still-needed-below-zero | KILLED | unit-report.mjs: R4 roles: "Marshal" and "marshal" together; declined places and places on |
| rp-lib-waiver-how-swapped | KILLED | unit-report.mjs: R5 where people signed   [got [["On the registration form",0,4],["On pape |
| rp-lib-whatsapp-counted-as-email | KILLED | unit-report.mjs: R6 the totals   [got [["Batches prepared",2],["Messages made (one for eac |
| rp-lib-template-rows-counted-as-messages | KILLED | unit-report.mjs: R6 the totals   [got [["Batches prepared",2],["Messages made (one for eac |
| rp-lib-money-net-is-projected | KILLED | unit-report.mjs: R7 a loss is a negative number   [got ["Net so far",20], wanted ["Net so  |
| rp-lib-file-name-raw | KILLED | unit-report.mjs: R8 a file name from the race, the report and the table   [got "Vizag Half |
| rp-lib-file-name-long | KILLED | unit-report.mjs: R8 the file name is plain letters, digits and dashes whatever the race is |
| rp-ui-tab-for-everyone | KILLED | reports-ui.mjs: U1 a viewer has no Reports tab |
| rp-ui-loads-for-viewers | KILLED | reports-ui.mjs: U1 a Reports tab button made up by hand does not make a viewer's page call |
| rp-ui-number-cell-unformatted | KILLED | reports-ui.mjs: U10b numbers are grouped the Indian way, rupees carry the rupee sign, a pe |
| rp-ui-percent-sign-missing | KILLED | reports-ui.mjs: U3 race: every table, heading, column and number on the screen is what the |
| rp-ui-word-cell-as-markup | KILLED | reports-ui.mjs: U3 reg: every table, heading, column and number on the screen is what the  |
| rp-ui-table-title-as-markup | KILLED | reports-ui.mjs: U10 the list made no picture, no script and no handler from it   [got [nul |
| rp-ui-column-label-as-markup | KILLED | reports-ui.mjs: U10 the list made no picture, no script and no handler from it   [got [nul |
| rp-ui-note-as-markup | KILLED | reports-ui.mjs: U10 the list made no picture, no script and no handler from it   [got [nul |
| rp-ui-unread-as-markup | KILLED | reports-ui.mjs: U10b the tables made nothing live   [got [null,2,4], wanted [null,0,0]] |
| rp-ui-report-title-as-markup | KILLED | reports-ui.mjs: U10 the list made no picture, no script and no handler from it   [got [nul |
| rp-ui-report-button-as-markup | KILLED | reports-ui.mjs: U10 every report title is the hostile text, shown as text |
| rp-ui-report-id-as-markup | KILLED | reports-ui.mjs: U10b a report id and title full of quotes and tags stay text and stay insi |
| rp-ui-table-id-as-markup | KILLED | reports-ui.mjs: U10b a table id full of quotes and tags stays inside its attribute (6 tabl |
| rp-ui-what-as-markup | KILLED | reports-ui.mjs: U10b the list made nothing live   [got [null,6,12], wanted [null,0,0]] |
| rp-ui-csv-without-bom | KILLED | reports-ui.mjs: U5 it is text/csv, UTF-8, and starts with a byte-order mark so that a spre |
| rp-ui-csv-not-csv-type | KILLED | reports-ui.mjs: U5 it is text/csv, UTF-8, and starts with a byte-order mark so that a spre |
| rp-ui-csv-saves-twice | KILLED | reports-ui.mjs: U5 two presses at once ask the server once   [got 2, wanted 1] |
| rp-ui-csv-stays-busy | KILLED | reports-ui.mjs: U5 pressing again later saves again   [got 1, wanted 2] |
| rp-ui-csv-error-silent | KILLED | reports-ui.mjs: U5 a save that failed says so and saves nothing: |
| rp-ui-late-report-wins | KILLED | reports-ui.mjs: U7 two picks one after the other, the first answered late: the screen is t |
| rp-ui-late-error-wins | KILLED | reports-ui.mjs: U7 a pick that fails late does not take the screen from the pick made afte |
| rp-ui-old-race-list-kept | KILLED | reports-ui.mjs: U7 switching race while a report is coming: the old answer is dropped and  |
| rp-ui-other-race-shown | KILLED | reports-ui.mjs: U7 the Reports tab opened after the race was changed on another screen dra |
| rp-ui-unlisted-report-asked | KILLED | reports-ui.mjs: U4 a pick button made up for the Money report asks the server for nothing  |
| rp-ui-list-error-no-toast | KILLED | reports-ui.mjs: U9 a list that fails to load a second time keeps the one on the screen, an |
| rp-ui-empty-table-silent | KILLED | reports-ui.mjs: U8 and the empty tables say "Nothing to count yet." |
| rp-ui-unread-not-shown | KILLED | reports-ui.mjs: U9 a source that could not be read is named on the screen, so a zero is ne |
| rp-ui-first-load-error-hidden | KILLED | reports-ui.mjs: U9 a backend file that does not have Reports yet says so, with "Try again" |
| rp-ui-refresh-does-nothing | KILLED | reports-ui.mjs: U7 "Refresh" asks again and shows the new registration: 9, not 8 (["Regist |
| rp-page-relay-unlisted-method | KILLED | pagecode.mjs: Reports branch: "login" is refused (only the three Reports methods go throug |
| rp-page-allowlist-wider | KILLED | pagecode.mjs: the Reports list and the Reports backend are the same 4 methods (none missin |
| rp-page-old-backend-text-leaks | KILLED | pagecode.mjs: Reports branch: a listed method missing in the backend says backend_old, not |
| pv-staff-gate-open | KILLED | privacy.mjs: W1 view1 calls pvList -> not_allowed   [wanted not_allowed, got director_only |
| pv-director-only-ignored | KILLED | privacy.mjs: W1 lead1 calls pvList -> director_only   [got ] |
| pv-session-never-expires | KILLED | privacy.mjs: W1 pvList with an expired session   [wanted not_logged_in, got no error] |
| pv-session-garbage-expiry-passes | KILLED | pentest-privacy.mjs: PA sessions with an odd expiry, no login, a login that is gone or a t |
| pv-token-printed-as-text | KILLED | privacy.mjs: W1 pvList with a list as the token   [wanted not_logged_in, got no error] |
| pv-short-token-looked-up | KILLED | pentest-privacy.mjs: PA sessions with an odd expiry, no login, a login that is gone or a t |
| pv-staff-row-gone-still-in | KILLED | privacy.mjs: W1 pvList with a person who is no longer staff   [wanted not_logged_in, got n |
| pv-user-name-case-sensitive | KILLED | pentest-privacy.mjs |
| pv-raw-error-leaves | KILLED | privacy.mjs: W9 registrations that cannot be read stop the plan, with no detail   [wanted  |
| pv-reveal-no-note | KILLED | privacy.mjs: W3 one note for every show: 0 |
| pv-reveal-note-failure-ignored | KILLED | privacy.mjs: W3 when the note cannot be written nothing is shown   [got "", wanted "pv_aud |
| pv-reveal-no-limit | KILLED | privacy.mjs: W3 forty shows an hour, then "too many"   [got [45,""], wanted [40,"pv_too_ma |
| pv-reveal-limit-shared-by-all | KILLED | privacy.mjs |
| pv-reveal-other-race-row | KILLED | privacy.mjs: W3 a row of another race (the race on the screen decides)   [wanted pv_not_fo |
| pv-reveal-value-not-cleaned | KILLED | pentest-privacy.mjs: PF a shown phone has no control or direction character, and is never  |
| pv-reveal-time-too-long | KILLED | privacy.mjs: W3 a director sees a registrant's phone number   [got ["9848012345","phone"," |
| pv-reveal-returns-whole-row | KILLED | pentest-privacy.mjs: PD a show answers from the row, with the time of the code, whatever e |
| pv-export-open-to-leads | KILLED | privacy.mjs: W1 lead1 calls pvExport -> director_only   [got ] |
| pv-export-no-note | KILLED | privacy.mjs: W4 each file is noted: undefined |
| pv-export-note-names-someone | KILLED | privacy.mjs: W4 each file is noted: Registrations: rows 1-5 of 5 · contact <img src=x oner |
| pv-export-erased-people-in-file | KILLED | unit-privacy.mjs: V7 an erased person is not in a file |
| pv-export-page-too-big | KILLED | unit-privacy.mjs: V7 2500 rows are three pages: 1000, 1000, 500 |
| pv-export-no-next-page | KILLED | unit-privacy.mjs: V7 2500 rows are three pages: 1000, 1000, 500 |
| pv-export-from-unbounded | KILLED | unit-privacy.mjs: V7 start refused: 1000001   [got "", wanted "pv_bad_request"] |
| pv-export-from-fraction | KILLED | unit-privacy.mjs: V7 start refused: 1.5   [got "", wanted "pv_bad_request"] |
| pv-export-kind-inherited | KILLED | unit-privacy.mjs: V7 kind refused: "__proto__"   [got "", wanted "pv_bad_request"] |
| pv-list-open-to-leads | KILLED | privacy.mjs: W1 lead1 calls pvList -> director_only   [got ] |
| pv-list-trail-unfiltered | KILLED | privacy.mjs: W5 six notes about contact details; the login and the report notes are not am |
| pv-plan-open-to-leads | KILLED | privacy.mjs: W1 lead1 calls pvErasePlan -> director_only   [got ] |
| pv-erase-open-to-leads | KILLED | privacy.mjs: W1 lead1 calls pvErase -> director_only   [got pv_need_confirm] |
| pv-erase-no-confirm | KILLED | privacy.mjs: W6 another person   [got [], wanted ["athlete~ath-other"]] |
| pv-erase-no-note | KILLED | privacy.mjs: W7 when the note cannot be written nothing is erased   [got ["","(erased)"],  |
| pv-erase-note-after-change | KILLED | privacy.mjs |
| pv-erase-stale-keys-allowed | KILLED | privacy.mjs: W7 a key of someone else is not in the plan   [wanted pv_stale, got server_er |
| pv-erase-too-big-allowed | KILLED | privacy.mjs: W6 and refuses to erase so many in one go   [wanted pv_too_big, got no error] |
| pv-erase-skips-dependents | KILLED | privacy.mjs: W7 the hand-over record loses the selfie and the friend and keeps that it hap |
| pv-erase-keeps-sign-ins | KILLED | privacy.mjs: W7 the athlete is signed out everywhere   [got 1, wanted 0] |
| pv-erase-removes-every-sign-in | KILLED | pentest-privacy.mjs: PN only the erased athlete's sign-ins are gone: every other athlete s |
| pv-plan-not-capped | KILLED | privacy.mjs: W6 a plan shows at most 200 rows and says it is cut   [got [205,205,true], wa |
| pv-plan-same-bib-any-name | KILLED | pentest-privacy.mjs: PN the Expo runner at the same bib is part of the person when the nam |
| pv-plan-shows-phone | KILLED | unit-privacy.mjs: V8 a row of the plan is masked and has a key   [got {"key":"reg~e~1","ki |
| pv-plan-shows-email | KILLED | unit-privacy.mjs: V8 a row of the plan is masked and has a key   [got {"key":"reg~e~1","ki |
| pvl-mask-phone-shows-six | KILLED | unit-privacy.mjs: V1 a ten digit number shows its last four digits   [got "••••••012345",  |
| pvl-mask-phone-short-shown | KILLED | unit-privacy.mjs: V1 six digits is not a phone number: nothing of it is shown   [got "•••• |
| pvl-mask-phone-empty-dots | KILLED | unit-privacy.mjs: V1 no digits is empty: ""   [got "••••••", wanted ""] |
| pvl-mask-email-shows-name | KILLED | unit-privacy.mjs: V2 first letter, dots, first letter of the domain, the ending   [got "ra |
| pvl-mask-email-shows-domain | KILLED | unit-privacy.mjs: V2 first letter, dots, first letter of the domain, the ending   [got "r• |
| pvl-mask-not-an-address-shown | KILLED | unit-privacy.mjs: V2 something that is not an address is hidden whole   [got "nope", wante |
| pvl-mask-first-sign-kept | KILLED | unit-privacy.mjs: V2 capitals are shown as small letters   [got "R•••@G•••.com", wanted "r |
| pvl-sample-number-not-masked | KILLED | unit-privacy.mjs: V3 a number is masked   [got "98480 12345", wanted "••••••2345"] |
| pvl-may-reveal-viewers | KILLED | unit-privacy.mjs: V4 viewer may reveal: false |
| pvl-may-export-leads | KILLED | unit-privacy.mjs: V4 lead may export: false |
| pvl-may-erase-leads | KILLED | unit-privacy.mjs: V4 lead may erase: false |
| pvl-may-inherited-word | KILLED | unit-privacy.mjs |
| pvl-reveal-kind-inherited | KILLED | unit-privacy.mjs: V5 kind refused: "__proto__"   [got "FIELDS_OF[a.kind].includes is not a |
| pvl-reveal-pacer-email | KILLED | unit-privacy.mjs: V5 a pacer has a phone number and nothing else to show   [got ["phone"," |
| pvl-reveal-any-field | KILLED | unit-privacy.mjs: V5 pacer/email/contact is refused |
| pvl-reveal-id-unbounded | KILLED | unit-privacy.mjs: V5 id refused: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxx   [got "", wanted "pv_bad_ |
| pvl-reason-any-text | KILLED | unit-privacy.mjs: V5 reason refused: "bored"   [got "", wanted "pv_need_reason"] |
| pvl-limit-too-high | KILLED | unit-privacy.mjs: V5 forty shows an hour, a shown detail stays thirty seconds |
| pvl-show-time-long | KILLED | unit-privacy.mjs: V5 forty shows an hour, a shown detail stays thirty seconds |
| pvl-person-short-phone | KILLED | unit-privacy.mjs: V8 refused: {"phone":"12345"}   [got "", wanted "pv_bad_person"] |
| pvl-person-half-email | KILLED | unit-privacy.mjs: V8 refused: {"email":"a@b"}   [got "", wanted "pv_bad_person"] |
| pvl-person-phone-first-ten | KILLED | unit-privacy.mjs: V8 a number: its last ten digits   [got {"phone":"9198480123","email":"" |
| pvl-isperson-email-case | KILLED | unit-privacy.mjs: V8 the same address in any case is the person |
| pvl-isperson-whole-number | KILLED | unit-privacy.mjs: V8 the same number in any writing is the person |
| pvl-patch-reg-keeps-phone | KILLED | unit-privacy.mjs: V9 a registration loses who the person is   [got ["(erased)","","9848012 |
| pvl-patch-reg-keeps-form | KILLED | unit-privacy.mjs: V9 a registration loses who the person is   [got ["(erased)","","","","[ |
| pvl-summary-wrong-plural | KILLED | unit-privacy.mjs: V8 the plan in words   [got "2 registration, 1 volunteers", wanted "2 re |
| pv-rd-regs-phone-raw | KILLED | privacy.mjs: W2 boss: the registrations list holds no full phone number or address   [got  |
| pv-rd-regs-email-raw | KILLED | privacy.mjs: W2 boss: the registrations list holds no full phone number or address   [got  |
| pv-rd-pacers-phone-raw | KILLED | privacy.mjs: W2 boss: the pacers list holds no full phone number   [got ["+91 98480","9111 |
| pv-rd-vols-phone-raw | KILLED | privacy.mjs: W2 boss: the volunteers list holds no full phone number or address   [got ["9 |
| pv-rd-vols-email-raw | KILLED | privacy.mjs: W2 boss: the volunteers list holds no full phone number or address   [got ["a |
| pv-rd-form-sample-raw | KILLED | privacy.mjs: W2 form examples that are numbers are masked   [got false, wanted true] |
| pv-rd-pacer-edit-saves-mask | KILLED | privacy.mjs |
| pv-rd-pacer-edit-blank-wipes | KILLED | privacy.mjs: W13 an edit saved with the phone box empty keeps the number   [got "", wanted |
| pv-rd-erased-pacer-revived | KILLED | privacy.mjs: W13 an erased pacer cannot be edited back to life   [wanted no_pacer, got no  |
| pv-rd-import-overwrites-erased | KILLED | privacy.mjs: W8 the erased registration stays erased   [got ["Asha Rao","9848012345","asha |
| pv-rd-send-to-expo-erased | KILLED | privacy.mjs: W8 sending again does not make a runner out of the erased registration: {"add |
| pv-xb-runner-phone-raw | KILLED | privacy.mjs: W2 Expo boss: the runner list holds no full phone number or address   [got [" |
| pv-xb-runner-email-raw | KILLED | privacy.mjs: W2 Expo boss: the runner list holds no full phone number or address   [got [" |
| pv-xb-upsert-revives-erased | KILLED | privacy.mjs: W8 a sync from findmybib adds the new runner and does not touch the erased on |
| pv-page-relay-unlisted-method | KILLED | pagecode.mjs: Privacy branch: "login" is refused (only the five Privacy methods go through |
| pv-page-allowlist-wider | KILLED | pagecode.mjs: the Privacy list and the Privacy backend are the same 6 methods (none missin |
| pv-page-old-backend-text-leaks | KILLED | pagecode.mjs: Privacy branch: a listed method missing in the backend says backend_old, not |
| pv-ui-time-not-cut | KILLED | privacy-ui.mjs: U4 a time longer than thirty seconds is cut to thirty (the longest wait as |
| pv-ui-hide-keeps-value | KILLED | privacy-ui.mjs: U3 Hide puts the dots and the Show button back |
| pv-ui-value-as-markup | KILLED | privacy-ui.mjs: U5 a detail with markup in it is shown as the characters it is |
| pv-ui-mask-as-markup | KILLED | privacy-ui.mjs: U5 regs: the dots of a list that has markup in them are shown as the chara |
| pv-ui-reason-not-required | KILLED | privacy-ui.mjs: U3 pressing Show without a reason is told to pick one and asks the server  |
| pv-ui-show-button-for-everyone | KILLED | privacy-ui.mjs: U2 a viewer sees dots, no Show button, and is told they are hidden for the |
| pv-ui-clear-keeps-shown | KILLED | privacy-ui.mjs: U4 going to another tab and back hides it |
| pv-ui-hidden-page-keeps-shown | KILLED | privacy-ui.mjs: U4 the page going to the background hides it |
| pv-ui-late-answer-shown | KILLED | privacy-ui.mjs: U4 an answer that arrives after Cancel is not shown |
| pv-ui-expired-value-shown | KILLED | privacy-ui.mjs: U4b a cell drawn after the time was up shows the dots again, and only the  |
| pv-ui-erase-button-without-word | KILLED | privacy-ui.mjs: U8 drawn again with two ticked and "ERAS" typed, the button is still off |
| pv-ui-erase-click-without-word | KILLED | privacy-ui.mjs: U8 pressing the button while it is off asks the server nothing   [got 1, w |
| pv-ui-file-one-page-only | KILLED | privacy-ui.mjs: U7 a file of several pages asks for each page in turn, from where the serv |
| pv-ui-file-without-bom | KILLED | privacy-ui.mjs: U7 it starts with a byte-order mark and the heading row, so a spreadsheet  |
| pv-ui-file-without-reason | KILLED | privacy-ui.mjs: U7 a file without a reason is refused on the screen: no call, no file |
| pv-ui-erase-ticks-everything | KILLED | privacy-ui.mjs: U8 nothing is ticked at first |
| pv-ui-erase-keeps-shown | KILLED | privacy-ui.mjs: U8 and the open question about a number is closed (nothing that was being  |
| pv-ui-trail-text-as-markup | KILLED | privacy-ui.mjs: U6 a note with markup in its fields is drawn as the characters it is (who, |
| pv-ui-plan-name-as-markup | KILLED | privacy-ui.mjs: U8 a name with markup is shown as text in the list |
| diag-advice-comes-last | KILLED | diagnose-ui.mjs: P4 two empty modules are both named, racedir.web.js first |
| diag-details-cut-short | KILLED | diagnose-ui.mjs: P4 two empty modules are both named, racedir.web.js first |
| diag-older-copy-not-reported | KILLED | diagnose-ui.mjs: P8 an older finance.web.js: how many methods it has and which are missing |
| diag-empty-module-not-reported | KILLED | diagnose-ui.mjs: P2 an empty privacy.web.js is named, with the advice to paste it again |
| diag-method-name-allows-markup | KILLED | diagnose-ui.mjs: P15 markup in a method name is stripped to letters and digits |
| diag-method-name-not-cut | KILLED | diagnose-ui.mjs: P15 a long name is cut to 40 characters |
| diag-page-code-old-without-detail | KILLED | diagnose-ui.mjs: P14 an unlisted method: page_code_old and its name |
| diag-backend-old-without-detail | KILLED | diagnose-ui.mjs: P2 an empty privacy.web.js is named, with the advice to paste it again |
| diag-singular-empty-wrong | KILLED | diagnose-ui.mjs: P12 a fourth empty module is "1 more module has none of its methods" |
| diag-singular-old-wrong | KILLED | diagnose-ui.mjs: P10 two older copies are named, a third is counted |
| diag-fallback-sentence-removed | KILLED | diagnose-ui.mjs: P13 when every module answers, the sentence is still advice |
| diag-unlisted-method-ignored | KILLED | diagnose-ui.mjs |
| diag-embed-details-uncapped | KILLED | diagnose-ui.mjs: E4 2,000 characters of details are cut to 400 |
| diag-embed-details-dropped | KILLED | diagnose-ui.mjs: E1 the login screen says the sentence for backend_old and the file to loo |
| diag-embed-no-answer-text-plain | KILLED | diagnose-ui.mjs: E6 "no answer in time" says where to look: No answer from the server in t |
| diag-embed-prototype-name-is-a-code | KILLED | diagnose-ui.mjs: E6 a name from the prototype is not a known code |
| diag-embed-unknown-code-uncut | KILLED | diagnose-ui.mjs: E6 a long unknown code is cut to 120 characters |
| diag-embed-toast-uses-markup | KILLED | diagnose-ui.mjs: E3 markup in the details is not turned into elements and does not run |
| diag-embed-login-error-uses-markup | KILLED | diagnose-ui.mjs: E3 markup in the details is not turned into elements and does not run |
| diag-volunteer-embed-shows-details | KILLED | diagnose-ui.mjs: V7 volunteer: details after the bar are never shown (page_code_old) |
| diag-volunteer-embed-prototype-name-is-a-code | KILLED | diagnose-ui.mjs: V7 volunteer: a name from the prototype is not a code |
| diag-volunteer-embed-no-answer-text-plain | KILLED | diagnose-ui.mjs: V7 volunteer: "no answer" says what to try, and whom to tell: No answer f |
| diag-volunteer-relay-names-method | KILLED | diagnose-ui.mjs: V3 volunteer: a method the page code does not list is answered "page_code |
| diag-volunteer-relay-ignores-unlisted | KILLED | diagnose-ui.mjs: V3 volunteer: a method the page code does not list is answered "page_code |
| diag-volunteer-relay-no-backend-check | KILLED | diagnose-ui.mjs: V2 volunteer: a listed method the backend does not have is answered "back |
| diag-athlete-embed-shows-details | KILLED | diagnose-ui.mjs: V7 athlete: details after the bar are never shown (page_code_old) |
| diag-athlete-embed-prototype-name-is-a-code | KILLED | diagnose-ui.mjs: V7 athlete: a name from the prototype is not a code |
| diag-athlete-embed-no-answer-text-plain | KILLED | diagnose-ui.mjs: V7 athlete: "no answer" says what to try, and whom to tell: No answer fro |
| diag-athlete-relay-names-method | KILLED | diagnose-ui.mjs: V3 athlete: a method the page code does not list is answered "page_code_o |
| diag-athlete-relay-ignores-unlisted | KILLED | diagnose-ui.mjs: V3 athlete: a method the page code does not list is answered "page_code_o |
| diag-athlete-relay-no-backend-check | KILLED | diagnose-ui.mjs: V2 athlete: a listed method the backend does not have is answered "backen |
| diag-coach-embed-shows-details | KILLED | diagnose-ui.mjs: V7 coach: details after the bar are never shown (page_code_old) |
| diag-coach-embed-prototype-name-is-a-code | KILLED | diagnose-ui.mjs: V7 coach: a name from the prototype is not a code |
| diag-coach-embed-no-answer-text-plain | KILLED | diagnose-ui.mjs: V7 coach: "no answer" says what to try, and whom to tell: No answer from  |
| diag-coach-relay-names-method | KILLED | diagnose-ui.mjs: V3 coach: a method the page code does not list is answered "page_code_old |
| diag-coach-relay-ignores-unlisted | KILLED | diagnose-ui.mjs: V3 coach: a method the page code does not list is answered "page_code_old |
| diag-coach-relay-no-backend-check | KILLED | diagnose-ui.mjs: V2 coach: a listed method the backend does not have is answered "backend_ |
| diag-runner-embed-shows-details | KILLED | diagnose-ui.mjs: V9 runner: details after the bar are never shown |
| diag-guide-wrong-logs-path | KILLED | diagnose-ui.mjs: G6 the row for "Something went wrong (server_error)" says where Wix shows |
| diag-guide-drops-end-marker | KILLED | diagnose-ui.mjs: G5 the guide tells you to look for the end marker with Ctrl+End |
| diag-guide-allows-duplicating-rd | KILLED | diagnose-ui.mjs: G7 the guide says not to duplicate /rd for the volunteer page, and the el |
| diag-guide-wrong-element-id | KILLED | diagnose-ui.mjs: G7 the guide says not to duplicate /rd for the volunteer page, and the el |
| diag-guide-drops-publish | KILLED | diagnose-ui.mjs: G8 the guide says to save, publish and test at the real address, not ?rc= |
| diag-guide-misquotes-sentence | KILLED | diagnose-ui.mjs: G9 the guide quotes the two sentences of the Director screen word for wor |
| diag-guide-drops-events-note | KILLED | diagnose-ui.mjs: G12 the guide says the Wix Events connection is opened only on the Regist |
| diag-marker-missing-racedir | KILLED | diagnose-ui.mjs |
| diag-marker-missing-ai-core | KILLED | diagnose-ui.mjs |
| diag-all-empty-not-one-line | KILLED | diagnose-ui.mjs: P6 with every module empty the sentence is one line of advice, then what  |
| diag-all-empty-count-wrong | KILLED | diagnose-ui.mjs: P6 with every module empty the sentence is one line of advice, then what  |
| diag-empty-advice-names-first-module | KILLED | diagnose-ui.mjs: P2 an empty privacy.web.js is named, with the advice to paste it again |
| diag-empty-method-count-wrong | KILLED | diagnose-ui.mjs: P2 an empty privacy.web.js is named, with the advice to paste it again |
| diag-module-list-drops-privacy | KILLED | diagnose-ui.mjs: P0 the check knows the ten web modules the page imports |
| diag-module-list-drops-racedir | KILLED | diagnose-ui.mjs: P0 the check knows the ten web modules the page imports |
| diag-empty-means-any-missing | KILLED | diagnose-ui.mjs: P8 an older finance.web.js: how many methods it has and which are missing |
| diag-old-includes-empty | KILLED | diagnose-ui.mjs: P2 an empty privacy.web.js is named, with the advice to paste it again |
| diag-guide-says-10-files | KILLED | diagnose-ui.mjs: G4 the guide says all 11 are needed |
| diag-guide-keeps-old-helpers | KILLED | diagnose-ui.mjs: G4 the guide says to delete the eleven old helper files |
| diag-guide-quickstart-keeps-helpers | KILLED | diagnose-ui.mjs: G4 the guide says to delete the eleven old helper files |
| diag-guide-drops-fallback-row | KILLED | diagnose-ui.mjs: G10 the guide explains the bracket sentence "every backend module answers |
| diag-guide-drops-all-empty-row | KILLED | diagnose-ui.mjs: P21 the setup guide quotes the all-empty sentence with what the page sees |
| diag-guide-empty-row-misquoted | KILLED | diagnose-ui.mjs: G10 the guide explains the bracket sentence "racedir.web.js has none of i |
| diag-quickstart-preview-address | KILLED | diagnose-ui.mjs: Q5 the quick start says to open the published address, not the Editor's P |
| diag-quickstart-keeps-first-password | KILLED | diagnose-ui.mjs: Q6 the quick start says to sign in as master, to change that password at  |
| diag-quickstart-drops-devmode | KILLED | diagnose-ui.mjs: Q2 the quick start says to turn Dev Mode on, add 11 web modules and check |
| diag-quickstart-wrong-count | KILLED | diagnose-ui.mjs: G4 nothing in the guide still counts 22 files or asks for a helper beside |
| diag-quickstart-wrong-login | KILLED | diagnose-ui.mjs: Q6 the quick start says to sign in as master, to change that password at  |
| diag-upgrade-forgets-helper-delete | KILLED | diagnose-ui.mjs: Q9 UPGRADE.md says to delete the 11 helper files after step 1 and to give |
| bundle-export-let-allowed | KILLED | bundle.mjs: B6 the tool refuses "export let" (a later change would not reach the importing |
| bundle-cycle-allowed | KILLED | bundle.mjs: B6 the tool refuses an import cycle   [message: Maximum call stack size exceed |
| bundle-default-import-allowed | KILLED | bundle.mjs: B6 the tool refuses a default import of one of our files   [message: Cannot re |
| bundle-name-clash-not-checked | KILLED | bundle.mjs: B6 the tool refuses a helper that would find the web module's own name instead |
| bundle-newer-syntax-allowed | KILLED | bundle.mjs: B6 the tool refuses syntax newer than ES2020 (Wix may not read it)   [message: |
| bundle-end-line-not-required | KILLED | bundle.mjs: B6 the tool refuses a source file that does not end with its END line (a.web.j |
| bundle-key-stays-in-body | KILLED | bundle.mjs |
| bundle-helpers-in-wrong-order | KILLED | bundle.mjs |
| bundle-wix-import-repeated | KILLED | bundle.mjs |
| bundle-helper-end-line-kept | KILLED | bundle.mjs |
| bundle-helper-export-kept | KILLED | bundle.mjs |
| bundle-namespace-import-lost | KILLED | bundle.mjs |
| bundle-rename-lost | KILLED | bundle.mjs |
| bundle-missing-export-undetected | KILLED | bundle.mjs: B6 the tool refuses a name that the helper does not export   [message: it buil |
| col-lock-weakened | KILLED | collections.mjs: C2 RDComms in comms.web.js: read, insert, update and remove are all Admin |
| col-source-lock-weakened | KILLED | collections.mjs: C2 ExpoStaff in racedir.web.js: read, insert, update and remove are all A |
| col-source-field-not-text | KILLED | collections.mjs: C2 ExpoStaff in racedir.web.js: every column is plain Text, named by its  |
| col-doc-out-of-date | KILLED | collections.mjs: C5 docs/COLLECTIONS.md is exactly what "node tools/collections.mjs --doc" |
| auth-password-length-uncapped | KILLED | unit-auth.mjs:   at once, without hashing it (took 237506 ms) |
| auth-plain-password-compared-loosely | KILLED | unit-auth.mjs:   and it is case sensitive |
| auth-hash-without-salt | KILLED | unit-auth.mjs: the same password hashes differently each time (random salt) |
| auth-any-h1-text-is-a-hash | KILLED | unit-auth.mjs: something that merely starts with h1$ but is not a hash is plain text |
| auth-empty-password-matches-empty | KILLED | unit-auth.mjs: empty against empty does not match either |
| auth-hash-not-stretched | KILLED | unit-auth.mjs: a stored hash made earlier (fixed salt, 1,500 rounds) is still accepted: lo |
| diag-marker-misnamed-auth | KILLED | diagnose-ui.mjs |
| events-static-import-returns | KILLED | events-lazy.mjs: E1 no backend file imports wix-events.v2 at the top (that import is the o |
| events-every-failure-is-unavailable | KILLED | events-lazy.mjs: E4 the list of Wix events says "wix_events_denied" when the module is not |
| events-every-failure-is-denied | KILLED | events-lazy.mjs: E4 the list of Wix events says "wix_events_unavailable" when the module c |
| events-list-open-outside-try | KILLED | events-lazy.mjs: E4 the list of Wix events says "wix_events_unavailable" when the module c |
| events-holders-open-outside-try | KILLED | events-lazy.mjs: E4 the form fields say "wix_events_unavailable" when the module cannot be |
| events-failed-open-is-remembered | KILLED | events-lazy.mjs: E1 that one place is the small eventsApi function |
| events-opened-at-load | KILLED | events-lazy.mjs: E1 only two spots call eventsApi: the list of Wix events and the ticket h |
| guard-racedir-leaks-errors | KILLED | security.mjs: S8 every RaceOS method answers through the wrapper that turns an unexpected  |
| guard-exposoft-leaks-errors | KILLED | security.mjs: S8 every Expo desk method answers through the same wrapper |
| guard-training-leaks-errors | KILLED | security.mjs: S8 every Training method answers through the same wrapper |
| guard-reports-leaks-errors | KILLED | security.mjs: S8 every Reports method answers through the wrapper that lets only a known c |
| guard-racedir-method-unwrapped | KILLED | security.mjs: S8 every RaceOS method answers through the wrapper that turns an unexpected  |
| guard-finance-method-unwrapped | KILLED | security.mjs: S8 every Finance method answers through the wrapper that turns an unexpected |
| guard-finance-own-webmethod | KILLED | security.mjs: S8 every Finance method answers through the wrapper that turns an unexpected |
| guard-racedir-own-webmethod | KILLED | security.mjs: S8 every RaceOS method answers through the wrapper that turns an unexpected  |
| diag-guide-no-buildlog-choice | KILLED | diagnose-ui.mjs: G14 check 6 says where the report is (pop-up, then Developer Tools > Late |
| diag-guide-wrong-latest-build | KILLED | diagnose-ui.mjs: G14 check 6 says where the report is (pop-up, then Developer Tools > Late |
| diag-guide-says-five-causes | KILLED | diagnose-ui.mjs: G14 the guide counts six causes and points at check 6 |
| diag-guide-table-forgets-check-6 | KILLED | diagnose-ui.mjs: G14 the table of sentences points at check 6 too |
| diag-guide-firsttime-forgets-popup | KILLED | diagnose-ui.mjs: G14 the first-time steps tell you about the pop-up when you publish |
| diag-guide-fallback-line-misquoted | KILLED | diagnose-ui.mjs: G14 the line the guide says to replace is in racedir.web.js, once, word f |
| diag-guide-fallback-wrong-module | KILLED | diagnose-ui.mjs: G14 the guide gives the two replacement lines (indented under item 6 in t |
| diag-upgrade-forgets-popup | KILLED | diagnose-ui.mjs: G14 the upgrade page for Package 6c tells you about the pop-up and the re |
| diag-embed-backend-sentence-no-buildlog | KILLED | diagnose-ui.mjs: E1 the login screen says the sentence for backend_old and the file to loo |
| diag-guide-quote-lacks-buildlog | KILLED | diagnose-ui.mjs: G9 the guide quotes the two sentences of the Director screen word for wor |
| diag-embed-backend-sentence-points-elsewhere | KILLED | diagnose-ui.mjs: E1 the login screen says the sentence for backend_old and the file to loo |
| wix-lint-globalthis-returns | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "es6 + browser"   [got ["no-undef 'global |
| wix-lint-crypto-directive-returns | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "es6 + browser"   [got ["no-redeclare 'cr |
| wix-lint-window-used | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "es6 + node"   [got ["no-undef 'window' i |
| wix-lint-const-reassigned | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "es6 + browser"   [got ["no-const-assign  |
| wix-lint-newer-builtin-used | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "es6 + browser"   [got ["no-undef 'BigInt |
| wix-lint-crypto-without-directive | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "strict"   [got ["no-undef 'crypto' is no |
| wix-lint-undeclared-name-in-page | KILLED | wixcheck.mjs: X1 wix/director/director-page-code.js has no error under "es6 + browser"   [ |
| wix-page-imports-missing-module | KILLED | wixcheck.mjs: X4 wix/director/volunteer-page-code.js imports backend/racedir2.web, which i |
| wire-racedir-wrapper-never-answers | KILLED | wire.mjs |
| wire-exposoft-wrapper-never-answers | KILLED | wire.mjs: W2 exposoft: asked with WIRE none of its 16 methods throws, whatever it is given |
| wire-training-wrapper-never-answers | KILLED | wire.mjs: W2 training: asked with WIRE none of its 38 methods throws, whatever it is given |
| wire-finance-wrapper-never-answers | KILLED | wire.mjs: W2 finance: asked with WIRE none of its 23 methods throws, whatever it is given  |
| wire-results-wrapper-never-answers | KILLED | wire.mjs: W2 results: asked with WIRE none of its 12 methods throws, whatever it is given  |
| wire-print-wrapper-never-answers | KILLED | wire.mjs: W2 print: asked with WIRE none of its 6 methods throws, whatever it is given (an |
| wire-comms-wrapper-never-answers | KILLED | wire.mjs: W2 comms: asked with WIRE none of its 12 methods throws, whatever it is given (a |
| wire-waivers-wrapper-never-answers | KILLED | wire.mjs: W2 waivers: asked with WIRE none of its 9 methods throws, whatever it is given ( |
| wire-runner-wrapper-never-answers | KILLED | wire.mjs: W2 runner: asked with WIRE none of its 3 methods throws, whatever it is given (a |
| wire-racedir-wrapper-always-answers | KILLED | wire.mjs: W2 called with one argument (an older page code, the other suites) it throws as  |
| wire-racedir-wrapper-any-second-argument | KILLED | wire.mjs: W2 only WIRE itself asks: 1 still throws   [got "", wanted "bad_login"] |
| wire-finance-wrapper-always-answers | KILLED | wire.mjs: W2 for every method and two bad calls: the code it throws is the code it answers |
| wire-training-wrapper-any-second-argument | KILLED | wire.mjs: W5 wix/training/training.web.js: it answers only when wire is exactly WIRE (the  |
| wire-privacy-wrapper-code-thrown | KILLED | wire.mjs: W2 privacy: asked with WIRE none of its 5 methods throws, whatever it is given ( |
| wire-privacy-wrapper-server-error-thrown | KILLED | wire.mjs |
| wire-privacy-wrapper-always-answers | KILLED | wire.mjs: W2 Privacy: a collection that cannot be read is thrown as "server_error" when no |
| wire-reports-wrapper-code-thrown | KILLED | wire.mjs: W2 reports: asked with WIRE none of its 3 methods throws, whatever it is given ( |
| wire-reports-wrapper-server-error-thrown | KILLED | wire.mjs |
| wire-reports-wrapper-always-answers | KILLED | wire.mjs: W2 Reports: a collection that cannot be read is thrown as "server_error" when no |
| wire-failure-key-renamed | KILLED | wire.mjs: W1 an error becomes { __rdError: its message }   [got {"rdError":"bad_login"}, w |
| wire-failure-not-cut | KILLED | wire.mjs: W1 a long message is cut to 500 characters   [got 900, wanted 500] |
| wire-failure-empty-code-allowed | KILLED | wire.mjs: W1 undefined becomes server_error (no "[object Object]" or "undefined" on the sc |
| wire-failure-thrown-text-lost | KILLED | wire.mjs: W1 a thrown text is the code   [got {"__rdError":"server_error"}, wanted {"__rdE |
| wire-failure-object-shown | KILLED | wire.mjs: W1 undefined becomes server_error (no "[object Object]" or "undefined" on the sc |
| wire-wire-constant-changed | KILLED | wire.mjs: W1 WIRE is 2   [got 3, wanted 2] |
| wire-page-director-rd-no-marker | KILLED | wire.mjs: W3 director-page-code.js -> rd.whoami: the call passes the screen's argument and |
| wire-page-director-expo-no-marker | KILLED | wire.mjs: W3 director-page-code.js -> expo.enter: the call passes the screen's argument an |
| wire-page-director-fin-no-marker | KILLED | wire.mjs: W3 director-page-code.js -> fin.finOverview: the call passes the screen's argume |
| wire-page-director-pv-no-marker | KILLED | wire.mjs: W3 director-page-code.js -> pv.pvList: the call passes the screen's argument and |
| wire-page-volunteer-no-marker | KILLED | wire.mjs: W3 volunteer-page-code.js -> rd.openEvents: the call passes the screen's argumen |
| wire-page-runner-no-marker | KILLED | wire.mjs: W3 runner-page-code.js -> pub.pubRaces: the call passes the screen's argument an |
| wire-page-athlete-no-marker | KILLED | wire.mjs: W3 athlete-page-code.js -> tr.openPlans: the call passes the screen's argument a |
| wire-page-coach-no-marker | KILLED | wire.mjs: W3 coach-page-code.js -> tr.tLogin: the call passes the screen's argument and as |
| wire-page-director-answer-ignored | KILLED | wire.mjs: W3 director-page-code.js -> rd.whoami: an answer { __rdError } reaches the scree |
| wire-page-director-marker-changed | KILLED | wire.mjs: W3 director-page-code.js -> rd.whoami: the call passes the screen's argument and |
| wire-page-volunteer-answer-ignored | KILLED | wire.mjs: W3 volunteer-page-code.js -> rd.openEvents: an answer { __rdError } reaches the  |
| wire-page-volunteer-marker-changed | KILLED | wire.mjs: W3 volunteer-page-code.js -> rd.openEvents: the call passes the screen's argumen |
| wire-page-runner-answer-ignored | KILLED | wire.mjs: W3 runner-page-code.js -> pub.pubRaces: an answer { __rdError } reaches the scre |
| wire-page-runner-marker-changed | KILLED | wire.mjs: W3 runner-page-code.js -> pub.pubRaces: the call passes the screen's argument an |
| wire-page-athlete-answer-ignored | KILLED | wire.mjs: W3 athlete-page-code.js -> tr.openPlans: an answer { __rdError } reaches the scr |
| wire-page-athlete-marker-changed | KILLED | wire.mjs: W3 athlete-page-code.js -> tr.openPlans: the call passes the screen's argument a |
| wire-page-coach-answer-ignored | KILLED | wire.mjs: W3 coach-page-code.js -> tr.tLogin: an answer { __rdError } reaches the screen a |
| wire-page-coach-marker-changed | KILLED | wire.mjs: W3 coach-page-code.js -> tr.tLogin: the call passes the screen's argument and as |
| wire-page-director-answer-any-key | KILLED | wire.mjs: W3 director-page-code.js -> rd.whoami: a value that merely has that key with som |
| wire-page-director-answer-posts-ok | KILLED | wire.mjs: W3 director-page-code.js -> rd.whoami: an answer { __rdError } reaches the scree |
| wire-page-director-answer-drops-code | KILLED | wire.mjs: W3 director-page-code.js -> rd.whoami: an answer { __rdError } reaches the scree |
| wire-page-volunteer-answer-drops-code | KILLED | wire.mjs: W3 volunteer-page-code.js -> rd.openEvents: an answer { __rdError } reaches the  |
| wire-page-coach-answer-posts-ok | KILLED | wire.mjs: W3 coach-page-code.js -> tr.tLogin: an answer { __rdError } reaches the screen a |
| wire-embed-wix-text-unmapped | KILLED | wire.mjs: W4 Wix's own text is explained: Wix could not run the backend, not a wrong passw |
| wire-embed-wix-text-case-sensitive | KILLED | wire.mjs: W4 Wix's own text is explained: Wix could not run the backend, not a wrong passw |
| wire-embed-wix-sentence-blames-password | KILLED | wire.mjs: W4 Wix's own text is explained: Wix could not run the backend, not a wrong passw |
| wire-embed-wix-sentence-no-buildlog | KILLED | wire.mjs: W4 Wix's own text is explained: Wix could not run the backend, not a wrong passw |
| wire-embed-show-box-missing | KILLED | wire.mjs: W4 the sign-in form has a "Show password" box |
| wire-embed-show-handler-missing | KILLED | wire.mjs: W4 ticking the box shows what was typed, and keeps it |
| wire-embed-show-inverted | KILLED | wire.mjs: W4 ticking the box shows what was typed, and keeps it |
| wire-embed-password-capitalised | KILLED | wire.mjs: W4 #lgPass is not capitalised or corrected by a phone keyboard |
| wire-embed-username-capitalised | KILLED | wire.mjs: W4 #lgUser is not capitalised or corrected by a phone keyboard |
| wire-upgrade-section-missing | KILLED | wire.mjs: W5 docs/UPGRADE.md says "# Package 6e (the sign-in message)" |
| wire-upgrade-setup-key-note-missing | KILLED | wire.mjs: W5 docs/UPGRADE.md says "near the top of `racedir.web.js` or `training.web.js`,  |
| wire-setup-row-drops-history | KILLED | wire.mjs: W5 docs/SETUP.md says "Before Package 6e the same text also appeared for an ordi |
| wix-lint-directive-comment-added | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "es6 + browser"   [got ["no-redeclare 'co |
| wix-lint-eslint-disable-added | KILLED | wixcheck.mjs: X3 comms.web.js uses no name outside ES2015 except console   [got [], wanted |
| wix-lint-var-redeclared | KILLED | wixcheck.mjs: X1 comms.web.js has no error under "es6 + browser"   [got ["no-redeclare 'co |
| wix-lint-duplicate-key-in-answer | KILLED | wixcheck.mjs: X5 comms.web.js is clean under eslint:recommended, but for the three style r |
| wix-lint-directive-in-page-code | KILLED | wixcheck.mjs: X1 wix/director/director-page-code.js has no error under "es6 + browser"   [ |
| diag-6f-seen-dropped | KILLED | diagnose-ui.mjs: P6 with every module empty the sentence is one line of advice, then what  |
| diag-6f-seen-counts-wrong-module | KILLED | diagnose-ui.mjs: P19 names that are not functions: the page sees 2 names and rd.login is a |
| diag-6f-seen-names-wrong-method | KILLED | diagnose-ui.mjs: P19 other kinds of value are told apart too (3 names, rd.login is a strin |
| diag-6f-page-pack-differs | KILLED | diagnose-ui.mjs: P20 the sign-in screen (director-embed.html) and the page code name the s |
| diag-6f-embed-pack-differs | KILLED | diagnose-ui.mjs: P20 the sign-in screen (director-embed.html) and the page code name the s |
| diag-6f-pasted-embed-pack-differs | KILLED | diagnose-ui.mjs: P20 rd-embed.html, the file that is pasted, names it too |
| diag-6f-sign-in-pack-line-dropped | KILLED | diagnose-ui.mjs: E8 the sign-in screen shows the pack it belongs to, the one the page code |
| diag-6f-pack-ships-unbuilt-rd-embed | KILLED | diagnose-ui.mjs: P21 the pack builder puts those two page pieces under 2-pages/rd |
| diag-6f-upgrade-section-missing | KILLED | diagnose-ui.mjs: P20 UPGRADE.md has a section for Package 6f |
| diag-6f-upgrade-step-a-wrong-file | KILLED | diagnose-ui.mjs: P21 step A names 1-backend/racedir.web.js |
| diag-6f-upgrade-step-a-no-card-check | KILLED | diagnose-ui.mjs: P21 step A says the sign-in card must then read "RaceOS pack 6f" |
| diag-6f-upgrade-step-a-no-proceed | KILLED | diagnose-ui.mjs: P21 step A says to proceed with that one publish and then read build.log |
| diag-6f-upgrade-step-b-file-missing | KILLED | diagnose-ui.mjs: P21 step B lists the backend file privacy |
| diag-6f-upgrade-step-c-no-buildlog | KILLED | diagnose-ui.mjs: P21 step C asks for the screenshot of the sentence and of build.log |
| diag-6f-setup-row-no-page-facts | KILLED | diagnose-ui.mjs: P21 the setup guide quotes the all-empty sentence with what the page sees |
| diag-6f-upgrade-step-a-no-key-note | KILLED | diagnose-ui.mjs: P21 step A tells you to put your own setup key back after pasting (pastin |
| diag-6f-setup-check6-contradicts-step-a | KILLED | diagnose-ui.mjs: P21 check 6 of the guide admits the one publish where "Proceed with publi |

## How to run

```
sh tests/all.sh                  every suite once, writes this report
python3 tests/report.py --only security
python3 tests/mutants.py        mutation spot-checks
sh tests/days.sh                the date-sensitive suites again on three other days (a race 30, 60 and 90 days away falls on 1 January); about 12 minutes, run it before a release
```
