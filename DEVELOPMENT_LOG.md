# Development Log

> Last updated: 2026-09-07

Tracks what shipped, what still needs checking, and what is waiting on a human.

---

## Needs Manual Intervention

- [ ] **Confirm whether this project is deprecated.** PR **#2**, merged
      2026-07-28, is titled *"docs: mark oscar.portal deprecated (superseded by
      oscar-admin)"* — but substantial feature work has landed since, and
      `oscar.admin` exists as its own checkout. Either the deprecation is stale
      or the later work is going into a retired app. Nothing else in this file
      matters much until that is settled.
- [ ] **Two commits on `feat/reports-grouped-tabs-parity` are unpushed**, and
      the working tree carries **12 modified files and 2 untracked**. Push or
      discard so the work is not stranded locally.
- [ ] `README.md` is still the stock `create-next-app` boilerplate — it says
      nothing about what this app is or how it relates to `oscar.admin`.

---

## Pending Testing

- [ ] Grouped Reports tabs, refresh, and cohort agency — `cce5c5b`
- [ ] Report table pagination and the surveys completion-rate KPI — `7cde660`
- [ ] Reports panels, API Keys, client-referral metrics — `d74131b`
- [ ] Client referral detail/edit/API routes and sidebar entry — `6deaa22`
- [ ] Counties, referral reasons, follow-up reasons, counters, client referrals — `6896706`
- [ ] Date-range filter with fiscal configuration on the reports page — `bcb3f09`
- [ ] Rate-limiting alerts across pages — `801142b`

---

## Recently Shipped (needs verification)

| Commit | What | How to verify |
|---|---|---|
| `2112197` | Mock `getSession` in the logout route test | Run the suite |
| `7cde660` | Paginate report tables + surveys completion-rate KPI | Reports page |
| `cce5c5b` | Grouped Reports tabs, refresh, cohort agency | Reports page |
| `d74131b` | Reports panels, API Keys, client-referral metrics | Admin pages |
| `6deaa22` | Client-referral detail/edit/API routes | Create a referral |
| `6896706` | Counties, reasons, counters, client referrals | Each admin page |
| `bcb3f09` | Fiscal-aware date-range filter | Switch fiscal year |
| `f2d2bcd` | OSCAR Portal branding | Any page |
| `801142b` | Rate-limiting alerts | Force a 429 |
| `74aa9f8` | Admin dashboard | Dashboard |

---

## Known Issues

- **Deprecation status is ambiguous** — see above. This is the open question
  that governs whether any of the rest is worth doing.
- A documented API contract mismatch around permissions, with an error boundary
  added as mitigation — `b6243d1`.
- Uncommitted and unpushed work in the tree, listed above.
