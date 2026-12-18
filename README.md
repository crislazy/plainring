<h1 align="center">PlainRing V1.0</h1>
<p align="center"><i>A lightweight webring script in vanilla HTML and JavaScript, working based on PRs and script edits</i></p>

## Files

* `webring.js` — Reads `?site=` and `?to=` (`next`, `prev`, or `random`) and redirects using `sites.json`
* `members.js` — Renders the member count and directory list into your page
* `sites.json` - List of every member
* `redirect.html` — Page that loads `webring.js` ~ EXAMPLE PAGE
* `members.html` — Directory page that loads `members.js` ~ EXAMPLE PAGE

## Setup

1. Add your member list in `sites.json`:

```json
[
    {"name": "example", "url": "https://example.com"}
]
```

2. Optionally, edit both `members.html` and `redirect.html` pages (And make sure the scripts locations are correct)

3. Configuration

Both scripts expose simple top-of-file constants:

* `sites_location` — Path to `sites.json` (default: `"/sites.json"`).
* `name` (in `members.js`) — Class-name prefix for `.${name}-count`, `.${name}-list`, and `.${name}-list-member` (default: `"plainring"`)

## Member Links

Members can link into the ring using your `redirect.html` endpoint:

```html
<a href="https://YOUR-DOMAIN/redirect.html?site=YOUR-SITE-NAME&to=prev">Prev</a>
<a href="https://YOUR-DOMAIN/redirect.html?site=YOUR-SITE-NAME">Random</a>
<a href="https://YOUR-DOMAIN/redirect.html?site=YOUR-SITE-NAME&to=next">Next</a>
```

## Joining via Pull Request

1. Fork the repository.
2. Add your entry to `sites.json` (with or without `https://`).
3. Open a pull request.

## URL Handling & Safety

* **Auto `https://`:** URLs without `http://` or `https://` at the start automatically get `https://` prepended.
* **HTML escaping:** `members.js` escapes member names (`escapeText`) and link attributes (`escapeAttr`) before writing to the DOM so PRs can't break the directory markup.

## To-Do

* Add a demo page
* Add iframe widgets
* ...

## License

MIT — see the file headers / `LICENSE`.
