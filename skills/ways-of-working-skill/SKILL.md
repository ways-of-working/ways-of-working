---
name: ways-of-working-skill
description: Help a team define, write down, and run its ways of working (WOW) - ground rules, working agreements, team norms, principles, values, meeting and communication practices - using the ways-of-working collection of 100+ teamwork tips and curated articles. Use when someone asks how to set team norms or a working agreement, run better meetings, handle async/chat/email etiquette, onboard or give feedback, or wants a source article (Esther Derby, Amazon, Basecamp, Google, Tesla ground rules, etc.). This repo is a content collection, not software. Not for editing the repo - see ways-of-working-maintainer-skill.
---

# ways-of-working-skill - using the Ways of Working collection

`ways-of-working` is a **content repository**: Markdown tips for how people
work together in teams, plus curated source articles, translated into many
locales, with a static website at <https://ways-of-working.github.io/>. There
is nothing to install. Use the content to help a team make its ways of working
explicit.

Source of truth in a checkout: the root `README.md` (English overview, mirrors
`locales/en-us/index.md`) and `locales/<code>/<topic>/index.md`. Prefer reading
those over this summary.

## Core idea

Ways of working (WOW) can be principles, values, tenets, ground rules, norms,
working agreements, or culture. The README's "Success looks like" test: are
your ways of working **explicit** (written and easy to find), **understood**
(every teammate knows them and where to learn more), **open to debate**
(everyone knows how to propose changes), and **alertable** (people know when
one is broken and who handles it)?

## Topics (each is `locales/en-us/<slug>/index.md`)

Everyday practices: `meetings`, `asynchronous`, `chat`, `email`, `communications`,
`feedback`, `one-on-one`, `status-indicators`, `schedules`, `date-time-formats`,
`shared-spaces`, `projects`, `orientation`, `credentials`, `signing`, `bonding`,
`reflection`, `safety`, `glossary`.
Ideas: `goodness`, `focus`, `respect`, `collaborators`, `discussions`, `mutual`.
Source articles (slug ends `-by-<author>` or names the organization), for example:
`team-norms-by-esther-derby`, `working-agreements-by-jane-haskell`,
`ground-rules-at-tesla-by-elon-musk`, `ground-rules-by-tree-bressen`,
`high-velocity-decision-making-by-amazon`, `how-we-structure-our-work-and-teams-at-basecamp`,
`the-five-keys-to-a-successful-google-team`, `the-core-protocols-by-mccarthy`,
`the-7-habits-of-highly-effective-people`, `software-engineering-at-google`,
`the-unwritten-laws-of-engineering-at-stedi`, `scaled-agile-framework-safe`,
`makers-schedule-managers-schedule-by-paul-graham`. Run `ls locales/en-us` for the full list.

## Common tasks

- *Create a team working agreement:* read `team-norms-by-esther-derby`, `working-agreements-by-jane-haskell`, and `team-working-agreement-example-by-giffconstable`; hold a short session where each person proposes norms; write the agreed few down in the team's docs; assign an owner for breakages; review on a schedule.
- *Fix meetings:* start from `meetings` ("Set the stage / Announce the agenda / Aim the outcome"), add `ground-rules-for-effective-meetings-by-get-the-picture`, and `agenda-for-a-day-of-sessions` for longer sessions.
- *Reduce interruptions:* `focus`, `status-indicators`, `makers-schedule-managers-schedule-by-paul-graham`, `asynchronous`.
- *Onboarding:* `orientation`, `onboarding-and-induction-checklist-by-employme`, `engineering-management-checklist-by-patrick-newman`.
- *Define terms:* `glossary`.
- *Related repositories:* [leadership](https://github.com/joelparkerhenderson/leadership/), [principles](https://github.com/joelparkerhenderson/principles/).

## Other languages

`locales/` has one directory per locale (`<language>-<region>`, e.g. `de-de`, `fr-ca`, `ja-jp`, `ar-001`); the `-001` codes are world variants. Topic directory names are translated (e.g. `de-de/arbeitsvereinbarungen-von-jane-haskell`), so browse a locale's `index.md` instead of guessing English slugs. The website's language picker maps the same page across locales.

## Troubleshooting

- A root `README.md` link 404s: links there are prefixed `locales/en-us/`; open the same topic under `locales/<code>/`.
- `plan.md` and `tasks.md` at the repo root describe a "Digital Health & Care" book under `doc/`; that book is **not** in the repo now (`doc/` is empty), so do not cite it.
- Wanting to change or add content: use `ways-of-working-maintainer-skill`.
