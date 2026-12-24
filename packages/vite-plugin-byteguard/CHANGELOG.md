# Changelog

## [0.6.0](https://github.com/Blosharper/byteguard/compare/vite-plugin-byteguard-v0.5.1...vite-plugin-byteguard-v0.6.0) (2026-12-24)


### ⚠ BREAKING CHANGES

* `byteguard` and `vite-plugin-byteguard` no longer ship a CommonJS build. `require()` of either package needs a Node version that can require ES modules (22.12 or later); use `import` otherwise.

### Features

* ship ESM only and build with tsc on TypeScript 7.1 ([#20](https://github.com/Blosharper/byteguard/issues/20)) ([000d7a1](https://github.com/Blosharper/byteguard/commit/000d7a17e23b6f9b014f5fe1cea9e888d98cd5f6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * byteguard bumped from ^0.5.1 to ^0.6.0

## [0.5.1](https://github.com/Blosharper/byteguard/compare/vite-plugin-byteguard-v0.5.0...vite-plugin-byteguard-v0.5.1) (2026-10-28)


### Bug Fixes

* point package metadata to Blosharper/byteguard ([#11](https://github.com/Blosharper/byteguard/issues/11)) ([1df7e40](https://github.com/Blosharper/byteguard/commit/1df7e40e605d789f6c8e5b9e9095a9f633e4b06f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * byteguard bumped from ^0.5.0 to ^0.5.1

## [0.5.0](https://github.com/Blosharper/byteguard/compare/vite-plugin-byteguard-v0.4.1...vite-plugin-byteguard-v0.5.0) (2026-09-16)


### Features

* native key source, gzip pre-compression, and loadWorker ([#7](https://github.com/Blosharper/byteguard/issues/7)) ([3f9bea1](https://github.com/Blosharper/byteguard/commit/3f9bea13c2bf91ecec71955505fa542baf634a2f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * byteguard bumped from ^0.4.1 to ^0.5.0
