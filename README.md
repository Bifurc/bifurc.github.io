# bifurc.github.io

[![Deploy](https://github.com/Bifurc/bifurc.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Bifurc/bifurc.github.io/actions/workflows/deploy.yml)
[![Stars](https://img.shields.io/github/stars/Bifurc/bifurc.github.io?style=flat)](https://github.com/Bifurc/bifurc.github.io/stargazers)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-buy_me_a_coffee-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/codewrath)
[![GitHub Sponsors](https://img.shields.io/badge/GitHub_Sponsors-sponsor-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/HarshalKudale)

The website of [Bifurc](https://github.com/Bifurc/bifurc), served at **https://bifurc.github.io**.

It is a static site: TanStack Start renders every page to HTML at build time (`dist/client`), and the
**Deploy** workflow publishes that to GitHub Pages on every push to `main`, once a day, and by hand. Each build
reads the newest release of `Bifurc/bifurc`, for the version the site shows and for the two files installs from
before 0.7.1 still ask for (`/install.sh` and `/updates/v1/stable.json`).

The contact form posts to the endpoint in the `CONTACT_FORM_ENDPOINT` secret. Without it, the form points
people to GitHub issues.

## Development

```sh
bun install
bun run dev      # http://localhost:3001
bun run build    # the static site in dist/client
```

The license of Bifurc is the GNU AGPL 3.0; see the app repository.
