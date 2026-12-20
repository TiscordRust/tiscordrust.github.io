# Tiscord website

Run `node build.mjs ../docs` with a checkout of [docs](https://github.com/TiscordRust/docs) and serve `_site` with `python -m http.server 8000 -d _site`. No runtime or build dependencies beyond Node 22+.

Edit the paired Markdown files in docs/site. Each guide starts with a title and topology line. Each H2 contains one paragraph and an optional sh fence, separated by blank lines. Both languages must have matching commands. Content is rendered as plain text.

Pages builds on main, manually and daily for docs changes. Pull requests only build. Static files contain no deployment credentials. Inter and Vazirmatn licenses are included with the fonts.
