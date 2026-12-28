# Ved Verdens Ende Festival

Website for the Ved Verdens Ende festival in Sandved.

`main` holds the site for the coming festival, 28. - 31. juli 2027. Earlier
years are kept on branches, see [docs/release.md](docs/release.md).

## Development

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:3000

```bash
npm test
```

`npm test` runs the typecheck and a production build. CI runs the same on
every push.

## Documentation

- [AGENTS.md](AGENTS.md). How the site is built, the conventions, and how to verify a change. Written for coding agents, and it is the place to start for a person too.
- [docs/design.md](docs/design.md). Colours, fonts and layout rules.
- [docs/media.md](docs/media.md). How images and video are hosted.
- [docs/release.md](docs/release.md). Release, yearly rollover and archive branches.
