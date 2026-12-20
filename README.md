# Tiscord website

[English](https://tiscordrust.github.io/#/en/home) · [فارسی](https://tiscordrust.github.io/#/fa/home) · [Guide sources](https://github.com/TiscordRust/docs/tree/main/site)

![Tiscord homepage with download and hosting paths](https://raw.githubusercontent.com/TiscordRust/docs/main/screenshots/website.png)

The site helps visitors join a server, compare installations and follow eight guides in English or Persian. Screenshots are copied from the docs repository at build time.

## Run locally

Run `node build.mjs ../docs` with a checkout of [docs](https://github.com/TiscordRust/docs) and serve `_site` with `python -m http.server 8000 -d _site`. No runtime or build dependencies beyond Node 22+.

Run the local browser checks with Chrome installed. They cover both languages, mobile and desktop widths, image decoding, search, the setup selector and clipboard actions.

~~~sh
npm install --no-save playwright-core
node smoke.mjs
~~~

## Edit and publish

Edit the paired Markdown files in docs/site. Each guide starts with a title and topology line. Each H2 contains one paragraph and an optional sh fence, separated by blank lines. Both languages must have matching commands. Content is rendered as plain text.

Pages builds on main, manually and daily for docs changes. Pull requests only build. Static files contain no deployment credentials. Inter and Vazirmatn licenses are included with the fonts.
