# Locales

Ways Of Working content is organized by locale, so it can be translated and
shared globally.

## Locales

| Code    | Language                  | Status                       |
| ------- | ------------------------- | ---------------------------- |
| `en-us` | English (United States)   | Source locale, complete      |

Planned order for new locales: en-001, en-gb, en-gb-oxendict, cy-gb (then
cy-001), zh-cn (then zh-001), ar-001, hi-in (then hi-001).

## Layout

Each locale is `locales/<code>/`:

- `locales/<code>/index.md`: the locale's own README (the website's home page
  for that locale), with `README.md` → `index.md` symlink and `.locale-peer-id`.
- `locales/<code>/<slug>/index.md`: one topic, with `README.md` → `index.md`
  symlink and `.locale-peer-id`.

The repository's root `README.md` mirrors `locales/en-us/index.md`, with
links prefixed by `locales/en-us/` so they work from the root on GitHub.

## Peer ids

`.locale-peer-id` holds a 32-character lowercase hexadecimal id and a newline.
Every locale's version of the same topic has a byte-identical id, whatever its
slug. The id is how the website resolves "this page, in locale X".

## Slugs

Slugs are per locale, not shared: a translation may rename a topic directory to
a native-script or accented slug. Nothing assumes slugs match across locales,
and slug matching accepts any characters except `/`.

## Spelling

- en-us: American spelling (organization, license, program, canceled, analog).
- en-gb: British spelling (organise, colour, centre, licence, programme, maths).
- en-gb-oxendict: en-gb with Oxford -ize (organize, realize), keeping -yse (analyse).

Keep proper nouns as written, whatever the locale.

## Verify

For each locale directory and each topic directory in it: `index.md` exists,
`README.md` is a symlink to `index.md`, `.locale-peer-id` exists and is valid,
and internal links resolve.
