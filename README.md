# Tiscord website

[English](https://tiscordrust.github.io/#/en/home) · [فارسی](https://tiscordrust.github.io/#/fa/home) · [Guide sources](https://github.com/TiscordRust/docs/tree/main/site)

![Tiscord homepage with download and hosting paths](https://raw.githubusercontent.com/TiscordRust/docs/main/screenshots/website.png)

The site helps visitors join a server, compare installations and follow eight guides in English or Persian. Screenshots are copied from the docs repository at build time.

## Download Tiscord

<p align="center">
  <a href="https://tiscordrust.github.io/#/en/join"><img src="https://img.shields.io/badge/Find_my_download-5948EC?style=for-the-badge&logo=github&logoColor=white" alt="Find my download"></a>
  <a href="https://tiscordrust.github.io/#/fa/join"><strong>دانلود پیشنهادی برای دستگاه من</strong></a>
</p>

The download page checks your browser for the operating system and processor. Choose manually if you are downloading for another machine.

| Platform | Processor | Packages |
| :--- | :--- | :--- |
| 🪟 [Windows](https://tiscordrust.github.io/#/en/join/windows) | x64 · ARM64 | EXE · MSI where available |
| 🍎 [macOS](https://tiscordrust.github.io/#/en/join/macos) | Apple silicon · Intel | DMG |
| 🐧 [Linux](https://tiscordrust.github.io/#/en/join/linux) | x64 · ARM64 | AppImage · DEB · RPM |
| 🌐 [Web & mobile](https://tiscordrust.github.io/#/en/join/web) | Android · iOS · desktop | Open your community’s HTTPS address |

Package availability varies by release. [Browse all releases](https://github.com/TiscordRust/client/releases) or [verify a download with SHA256SUMS](https://github.com/TiscordRust/client/releases/latest/download/SHA256SUMS).

![Persian package picker with an example Windows recommendation](https://raw.githubusercontent.com/TiscordRust/docs/main/screenshots/downloads-fa.png)

## How downloads work

- [downloads.js](public/downloads.js) checks browser hints locally. If architecture is unknown it asks the visitor to pick. Touch-enabled iPads and Android devices get the web option.
- The join page reads the latest stable client release from GitHub. It builds links from listed installation packages and ignores updater archives and signatures. The release tag is shown alongside the checksums.
- [Pages](.github/workflows/pages.yml) refreshes the fallback list at build time. The checked-in [release snapshot](release.json) keeps local builds reproducible when offline. For a fresh local snapshot run `gh api repos/TiscordRust/client/releases/latest > release.json` before building.
- Append `/windows`, `/macos`, `/linux` or `/web` to either join route to highlight a manual selection. Leave the suffix off for device detection.

## Setup planner

The [planner](https://tiscordrust.github.io/#/en/host) generates a command per machine. Selecting music adds `TISCORD_MUSIC=1` only to the Core command. Pairing takes place in a private terminal after installation. The page never asks for a bot token.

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
