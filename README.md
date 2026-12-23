# Awesome BUNX

<div align="center">
    <img width="500" height="350" src="https://github.com/sindresorhus/awesome/raw/main/media/logo.svg" alt="Awesome">
    <br>
    <a href="https://awesome.re">
        <img src="https://awesome.re/badge.svg" alt="Awesome">
    </a>
    <p>A collection of Awesome JavaScript / TypeScript CLI Tools available from BUNX/NPX.</p>
    <p>you can use this list to find useful JavaScript and TypeScript CLI tools that are available
    for one-off execution via <code>bunx</code> or <code>npx</code>. The list is curated and
    maintained by the community, so feel free to contribute by adding your own favorite tools.</p>
    <p>
        <img src="https://img.shields.io/github/contributors/carlosferreyra/awesome-bunx" alt="Contributors">
        <img src="https://img.shields.io/github/license/carlosferreyra/awesome-bunx" alt="License">
        <img src="https://badges.pufler.dev/visits/carlosferreyra/awesome-bunx" alt="Visits">
        <img src="https://img.shields.io/github/stars/carlosferreyra/awesome-bunx" alt="Stars">
    </p>
    <a href="https://github.com/carlosferreyra/awesome-bunx/actions/workflows/ci.yml">
        <img src="https://github.com/carlosferreyra/awesome-bunx/actions/workflows/ci.yml/badge.svg" alt="Catalog Validation and Tool Checks">
    </a>
</div>

Inspired by <a href="https://github.com/carlosferreyra/awesome-uvx">awesome-uvx</a>,
<a href="https://github.com/carlosferreyra/awesome-cargo-install">awesome-cargo-install</a> and
<a href="https://github.com/oven-sh/awesome-bun">awesome-bun</a>.

**80 tools across 18 categories.**

## Contents


- [Build Tools & Bundlers](#build-tools-and-bundlers) (5)
- [Code Quality & Linters](#code-quality-and-linters) (5)
- [CSS & Styling Tools](#css-and-styling-tools) (5)
- [Database Tools](#database-tools) (4)
- [Deployment & Hosting](#deployment-and-hosting) (6)
- [Development Tools](#development-tools) (5)
- [Documentation](#documentation) (3)
- [Frontend Frameworks & Tools](#frontend-frameworks-and-tools) (6)
- [Package Management](#package-management) (6)
- [API & HTTP Tools](#api-and-http-tools) (4)
- [Scaffolding & Generators](#scaffolding-and-generators) (5)
- [Security](#security) (3)
- [Testing & Quality](#testing-and-quality) (5)
- [TypeScript Tools](#typescript-tools) (3)
- [Performance & Monitoring](#performance-and-monitoring) (4)
- [Utilities](#utilities) (5)
- [Version Control & Git](#version-control-and-git) (4)
- [Miscellaneous](#miscellaneous) (2)

## Reading the table

Any tool can be listed, whatever its age or popularity. These numbers are updated weekly to help you
judge for yourself, and don't affect what gets listed.

- **Popularity:** ★ GitHub stars and ↓ npm downloads last month. Automated installs inflate downloads.
- **Activity:** contributors and open pull requests on GitHub.
- **New:** first released less than 90 days ago. **Quiet:** no release for a year, often because the
  tool is finished. **Archived:** the source repository is read-only.
- **\*** The repository is shared by several listed tools, so its numbers cover all of them.
- **—** Not available.


<a id="build-tools-and-bundlers"></a>

## Build Tools & Bundlers

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [esbuild](https://esbuild.github.io/) | Extremely fast JavaScript and CSS bundler and minifier | `esbuild` | 0.28.2<br>2026-08-08 | ★ 40.2k<br>↓ 1.9B | 130 contributors<br>152 open PRs | MIT |
| [parcel](https://parceljs.org/) | Zero-configuration build tool for the web | `parcel` | 2.16.4<br>2026-02-02 | ★ 44k<br>↓ 1.6M | 435 contributors<br>186 open PRs | MIT |
| [rollup](https://rollupjs.org/) | Next-generation module bundler for JavaScript libraries | `rollup` | 5.1.0<br>2026-12-19 | ★ 26.3k<br>↓ 733.8M | 534 contributors<br>41 open PRs | MIT |
| [tsup](https://tsup.egoist.dev/) | Bundle TypeScript libraries with zero config, powered by esbuild | `tsup` | 9.0.0<br>2026-10-14 | ★ 11.3k<br>↓ 56.3M | 103 contributors<br>52 open PRs | MIT |
| [vite](https://vitejs.dev/) | Next generation frontend tooling — instant dev server and optimized builds | `vite` | 8.4.5<br>2026-12-21 | ★ 84.9k\*<br>↓ 1.2B | 1.4k contributors\*<br>386 open PRs\* | MIT |


<details>
<summary>esbuild examples</summary>

Bundle a TypeScript entry into a single JS file

```sh
bunx esbuild src/index.ts --bundle --outfile=dist/bundle.js
```

</details>


<details>
<summary>vite examples</summary>

Start the Vite dev server in the current project

```sh
bunx vite
```

Produce a production build

```sh
bunx vite build
```

</details>



<a id="code-quality-and-linters"></a>

## Code Quality & Linters

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [@biomejs/biome](https://biomejs.dev/) | Fast formatter and linter for JavaScript, TypeScript, JSON and more | `biome` | 2.6.11<br>2026-12-12 | ★ 26.5k<br>↓ 131.3M | 842 contributors<br>273 open PRs | MIT OR Apache-2.0 |
| [eslint](https://eslint.org/) | Pluggable static analyzer for JavaScript and TypeScript | `eslint` | 10.17.0<br>2026-12-11 | ★ 27.7k<br>↓ 923.8M | 1.2k contributors<br>40 open PRs | MIT |
| [oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Fast JavaScript/TypeScript linter written in Rust | `oxlint` | 1.98.0<br>2026-12-14 | ★ 23.9k<br>↓ 242.8M | 524 contributors<br>597 open PRs | MIT |
| [prettier](https://prettier.io/) | Opinionated code formatter supporting many languages | `prettier` | 3.10.3<br>2026-12-14 | ★ 52.8k<br>↓ 847.3M | 886 contributors<br>399 open PRs | MIT |
| [standard](https://standardjs.com/) | JavaScript style guide, linter, and formatter — zero config | `standard` | 17.1.2<br>2024-09-13 | ★ 29.4k<br>↓ 2.2M | 190 contributors<br>15 open PRs | MIT<br>**Quiet** |


<details>
<summary>@biomejs/biome examples</summary>

Lint and format the current project in one pass

```sh
bunx --package @biomejs/biome biome check .
```

</details>


<details>
<summary>prettier examples</summary>

Format every supported file in the project

```sh
bunx prettier --write .
```

</details>



<a id="css-and-styling-tools"></a>

## CSS & Styling Tools

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [@tailwindcss/cli](https://tailwindcss.com/docs/installation/tailwind-cli) | Compile Tailwind CSS stylesheets with the official CLI | `tailwindcss` | 4.3.5<br>2026-11-06 | ★ 99.2k<br>↓ 21.3M | 413 contributors<br>116 open PRs | MIT |
| [autoprefixer](https://github.com/postcss/autoprefixer) | PostCSS plugin to parse CSS and add vendor prefixes | `autoprefixer` | 10.7.1<br>2026-11-27 | ★ 22.1k<br>↓ 355.8M | 236 contributors<br>5 open PRs | MIT |
| [postcss-cli](https://github.com/postcss/postcss-cli) | Command line interface for PostCSS | `postcss` | 12.0.0<br>2026-09-04 | ★ 858<br>↓ 6.6M | 53 contributors<br>2 open PRs | MIT |
| [sass](https://sass-lang.com/) | Reference implementation of Sass written in Dart | `sass` | 2.2.0<br>2026-12-19 | ★ 4.2k<br>↓ 194.5M | 75 contributors<br>19 open PRs | MIT |
| [stylelint](https://stylelint.io/) | Modern, powerful linter that helps you avoid errors and enforce CSS conventions | `stylelint` | 18.2.0<br>2026-12-02 | ★ 11.5k<br>↓ 65.2M | 491 contributors<br>5 open PRs | MIT |


<details>
<summary>@tailwindcss/cli examples</summary>

Requires tailwindcss installed in the project and an input stylesheet importing it

```sh
bunx --package @tailwindcss/cli tailwindcss -i ./src/input.css -o ./dist/output.css
```

</details>


<details>
<summary>sass examples</summary>

Compile a Sass file to CSS

```sh
bunx sass input.scss output.css
```

</details>



<a id="database-tools"></a>

## Database Tools

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [drizzle-kit](https://orm.drizzle.team/) | CLI companion for Drizzle ORM — migrations and schema management | `drizzle-kit` | 0.31.11<br>2026-09-21 | ★ 36.6k<br>↓ 184.7M | 137 contributors<br>679 open PRs | MIT |
| [knex](https://knexjs.org/) | SQL query builder and migration tool for Node.js | `knex` | 3.3.0<br>2026-06-26 | ★ 20.3k<br>↓ 30.6M | 622 contributors<br>228 open PRs | MIT |
| [prisma](https://www.prisma.io/) | Next-generation Node.js and TypeScript ORM with a migration CLI | `prisma` | 8.0.0-rc.45<br>2026-12-17 | ★ 26<br>↓ 111.2M | 17 contributors<br>12 open PRs | Apache-2.0 |
| [sequelize-cli](https://github.com/sequelize/cli) | Command-line interface for Sequelize ORM | `sequelize` | 6.6.5<br>2026-01-05 | ★ 2.5k<br>↓ 6.7M | 105 contributors<br>31 open PRs | MIT |


<details>
<summary>prisma examples</summary>

Scaffold a new Prisma schema and .env

```sh
bunx prisma init
```

Create and apply a new development migration

```sh
bunx prisma migrate dev
```

</details>



<a id="deployment-and-hosting"></a>

## Deployment & Hosting

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [firebase-tools](https://github.com/firebase/firebase-tools) | Firebase command-line interface | `firebase` | 16.0.1<br>2026-12-17 | ★ 4.5k<br>↓ 23.1M | 412 contributors<br>693 open PRs | MIT |
| [netlify-cli](https://docs.netlify.com/cli/get-started/) | Netlify command-line tool for local development and deployment | `netlify`, `ntl` | 27.31.0<br>2026-12-17 | ★ 1.9k<br>↓ 2.1M | 234 contributors<br>58 open PRs | MIT |
| [serverless](https://www.serverless.com/) | Build and deploy serverless applications to any cloud | `serverless`, `sls` | 4.50.0<br>2026-12-16 | ★ 46.9k<br>↓ 7.3M | 1.2k contributors<br>115 open PRs | — |
| [sst](https://sst.dev/) | Build full-stack apps on your own infrastructure | `sst` | 4.17.2<br>2026-10-08 | ★ 26.5k<br>↓ 7.9M | 298 contributors<br>126 open PRs | MIT |
| [vercel](https://vercel.com/docs/cli) | Deploy and manage projects on the Vercel platform | `vercel`, `vc` | 69.6.1<br>2026-12-21 | ★ 16.7k<br>↓ 25.4M | 456 contributors<br>456 open PRs | Apache-2.0 |
| [wrangler](https://developers.cloudflare.com/workers/wrangler/) | Command-line tool for building with Cloudflare Workers and Pages | `wrangler` | 4.176.1<br>2026-12-21 | ★ 4.8k<br>↓ 223.8M | 663 contributors<br>162 open PRs | MIT OR Apache-2.0 |


<details>
<summary>vercel examples</summary>

Deploy the current directory to a preview URL

```sh
bunx vercel
```

</details>



<a id="development-tools"></a>

## Development Tools

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [concurrently](https://github.com/open-cli-tools/concurrently) | Run multiple commands concurrently, with prefixed output | `concurrently` | 10.1.0<br>2026-12-02 | ★ 7.8k<br>↓ 128.2M | 109 contributors<br>31 open PRs | MIT |
| [cross-env](https://github.com/kentcdodds/cross-env) | Cross-platform utility for setting environment variables | `cross-env`, `cross-env-shell` | 10.1.0<br>2025-09-29 | ★ 6.5k<br>↓ 162.2M | 55 contributors<br>0 open PRs | MIT<br>**Quiet**<br>**Archived** |
| [dotenv-cli](https://github.com/entropitor/dotenv-cli) | Run a command with environment variables loaded from a .env file | `dotenv` | 11.1.0<br>2026-10-28 | ★ 604<br>↓ 42.9M | 36 contributors<br>2 open PRs | MIT |
| [nodemon](https://nodemon.io/) | Automatically restart a Node.js app when files change | `nodemon` | 3.1.14<br>2026-02-20 | ★ 26.6k<br>↓ 69.6M | 183 contributors<br>14 open PRs | MIT |
| [npm-run-all](https://github.com/mysticatea/npm-run-all) | Run multiple npm-scripts in parallel or sequentially | `npm-run-all`, `run-p`, `run-s` | 4.1.5<br>2018-11-24 | ★ 5.8k<br>↓ 23.7M | 22 contributors<br>13 open PRs | MIT<br>**Quiet** |



<a id="documentation"></a>

## Documentation

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [@11ty/eleventy](https://www.11ty.dev/) | Simpler static site generator | `eleventy` | 3.1.8<br>2026-11-03 | ★ 20.1k<br>↓ 1.4M | 134 contributors<br>2 open PRs | MIT |
| [typedoc](https://typedoc.org/) | API documentation generator for TypeScript projects | `typedoc` | 0.28.20<br>2026-07-05 | ★ 8.4k<br>↓ 28.1M | 263 contributors<br>27 open PRs | Apache-2.0 |
| [vitepress](https://vitepress.dev/) | Vite-powered static site generator for technical documentation | `vitepress` | 1.6.4<br>2025-08-05 | ★ 18.6k<br>↓ 8.4M | 446 contributors<br>147 open PRs | MIT<br>**Quiet** |


<details>
<summary>@11ty/eleventy examples</summary>

Build and serve an Eleventy site locally

```sh
bunx --package @11ty/eleventy eleventy --serve
```

</details>


<details>
<summary>vitepress examples</summary>

Scaffold a new VitePress documentation site

```sh
bunx vitepress init
```

</details>



<a id="frontend-frameworks-and-tools"></a>

## Frontend Frameworks & Tools

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [astro](https://astro.build/) | All-in-one web framework for content-driven sites | `astro` | 7.5.2<br>2026-12-15 | ★ 64.8k\*<br>↓ 56.9M | 1.3k contributors\*<br>123 open PRs\* | MIT |
| [create-astro](https://docs.astro.build/en/install-and-setup/) | Scaffold a new Astro project | `create-astro` | 5.3.3<br>2026-12-01 | ★ 64.8k\*<br>↓ 621.8k | 1.3k contributors\*<br>123 open PRs\* | MIT |
| [next](https://nextjs.org/) | The React Framework for production-grade applications | `next` | 16.5.3<br>2026-12-17 | ★ 144.1k\*<br>↓ 390.1M | 4.2k contributors\*<br>3.1k open PRs\* | MIT |
| [nuxi](https://nuxt.com/docs/api/commands/) | Command-line interface for the Nuxt framework | `nuxi` | 4.2.0<br>2026-12-15 | ★ 403<br>↓ 1.3M | 118 contributors<br>13 open PRs | MIT |
| [storybook](https://storybook.js.org/) | Build and document UI components in isolation | `storybook` | 11.0.7<br>2026-12-16 | ★ 92k<br>↓ 170.9M | 2.9k contributors<br>282 open PRs | MIT |
| [sv](https://svelte.dev/docs/cli/overview) | Official Svelte CLI — scaffold and manage SvelteKit projects | `sv` | 1.11.0<br>2026-12-18 | ★ 517<br>↓ 860.9k | 79 contributors<br>16 open PRs | MIT |


<details>
<summary>sv examples</summary>

Create a new SvelteKit project

```sh
bunx sv create my-app
```

</details>



<a id="package-management"></a>

## Package Management

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [knip](https://knip.dev/) | Find unused dependencies, files, and exports in JavaScript and TypeScript projects | `knip`, `knip-bun` | 6.57.0<br>2026-12-19 | ★ 12.8k<br>↓ 152.1M | 389 contributors<br>17 open PRs | ISC |
| [npkill](https://npkill.js.org/) | Find and remove node_modules directories to free disk space | `npkill` | 1.0.0<br>2026-11-12 | ★ 9.8k<br>↓ 83.9k | 38 contributors<br>8 open PRs | MIT |
| [npm-check](https://github.com/dylang/npm-check) | Check for outdated, incorrect and unused dependencies | `npm-check` | 6.0.1<br>2022-07-16 | ★ 6.6k<br>↓ 966.2k | 47 contributors<br>26 open PRs | MIT<br>**Quiet** |
| [npm-check-updates](https://github.com/raineorshine/npm-check-updates) | Upgrade package.json dependencies to the latest versions | `ncu`, `npm-check-updates` | 23.1.1<br>2026-10-10 | ★ 10.3k<br>↓ 4.8M | 167 contributors<br>25 open PRs | Apache-2.0 |
| [publint](https://publint.dev/) | Check npm package exports and published files for compatibility problems | `publint` | 0.3.25<br>2026-10-01 | ★ 1.3k<br>↓ 12.7M | 21 contributors<br>13 open PRs | MIT |
| [taze](https://github.com/antfu/taze) | Modern cli tool that keeps deps fresh | `taze` | 21.3.0<br>2026-09-30 | ★ 4.3k<br>↓ 675k | 88 contributors<br>5 open PRs | MIT |


<details>
<summary>knip examples</summary>

Analyze an existing project for unused dependencies; requires a supported Node 20.19+/22.12+ version

```sh
bunx knip --dependencies
```

</details>


<details>
<summary>npm-check-updates examples</summary>

Upgrade all dependencies in package.json to the latest

```sh
bunx npm-check-updates -u
```

</details>


<details>
<summary>publint examples</summary>

Lint an already-built library package; requires Node 18 or newer

```sh
bunx publint ./packages/my-library
```

</details>



<a id="api-and-http-tools"></a>

## API & HTTP Tools

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [@openapitools/openapi-generator-cli](https://openapi-generator.tech/) | Generate API clients, server stubs, and documentation from OpenAPI specs | `openapi-generator-cli` | 2.44.1<br>2026-12-09 | ★ 1.9k<br>↓ 8.9M | 48 contributors<br>23 open PRs | Apache-2.0 |
| [@redocly/cli](https://redocly.com/docs/cli/) | Lint and bundle OpenAPI descriptions with configurable validation rules | `openapi`, `redocly` | 2.97.0<br>2026-12-18 | ★ 1.5k<br>↓ 22.5M | 171 contributors<br>71 open PRs | MIT |
| [json-server](https://github.com/typicode/json-server) | Full fake REST API with zero coding in seconds | `json-server` | 1.0.0-beta.15<br>2026-03-23 | ★ 75.7k<br>↓ 1.7M | 96 contributors<br>114 open PRs | MIT |
| [newman](https://github.com/postmanlabs/newman) | Command-line collection runner for Postman | `newman` | 6.2.3<br>2026-10-09 | ★ 7.2k<br>↓ 3.2M | 123 contributors<br>92 open PRs | Apache-2.0 |


<details>
<summary>@openapitools/openapi-generator-cli examples</summary>

Generate a TypeScript Axios client from an OpenAPI spec

```sh
bunx --package @openapitools/openapi-generator-cli openapi-generator-cli generate -i spec.yaml -g typescript-axios -o ./client
```

</details>


<details>
<summary>@redocly/cli examples</summary>

Validate using the minimal ruleset; requires a supported Node 20.19+/22.12+ version and npm 10+

```sh
bunx --package @redocly/cli redocly lint --extends=minimal openapi.yml
```

Bundle an OpenAPI description and its referenced files

```sh
bunx --package @redocly/cli redocly bundle openapi.yml -o bundled.yml
```

</details>



<a id="scaffolding-and-generators"></a>

## Scaffolding & Generators

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [create-next-app](https://nextjs.org/docs/api-reference/create-next-app) | Scaffold a new Next.js application with one command | `create-next-app` | 16.5.3<br>2026-12-17 | ★ 144.1k\*<br>↓ 2M | 4.2k contributors\*<br>3.1k open PRs\* | MIT |
| [create-t3-app](https://create.t3.gg/) | Interactive CLI to start a typesafe Next.js app (the T3 Stack) | `create-t3-app` | 7.40.0<br>2025-11-05 | ★ 29.2k<br>↓ 6.7k | 361 contributors<br>60 open PRs | MIT<br>**Quiet** |
| [create-vite](https://vitejs.dev/guide/) | Scaffold a new Vite project from an interactive prompt | `create-vite` | 9.4.2<br>2026-12-21 | ★ 84.9k\*<br>↓ 6.8M | 1.4k contributors\*<br>386 open PRs\* | MIT |
| [degit](https://github.com/Rich-Harris/degit) | Straightforward project scaffolding via git repository cloning | `degit` | 3.10.1<br>2026-10-21 | ★ 7.9k<br>↓ 3.2M | 23 contributors<br>1 open PR | MIT |
| [plop](https://plopjs.com/) | Micro-generator framework for consistent code scaffolding | `plop` | 4.0.5<br>2026-01-22 | ★ 7.6k<br>↓ 8.6M | 92 contributors<br>34 open PRs | MIT |


<details>
<summary>create-next-app examples</summary>

Create a new Next.js project named my-app

```sh
bunx create-next-app@latest my-app
```

</details>



<a id="security"></a>

## Security

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [audit-ci](https://github.com/IBM/audit-ci) | Audit dependencies in CI and fail on high-severity vulnerabilities | `audit-ci` | 8.1.0<br>2026-12-20 | ★ 300<br>↓ 3.1M | 30 contributors<br>0 open PRs | Apache-2.0 |
| [retire](https://retirejs.github.io/retire.js/) | Scanner detecting the use of JavaScript libraries with known vulnerabilities | `retire` | 6.1.3<br>2026-12-18 | ★ 4.2k<br>↓ 1.4M | 108 contributors<br>4 open PRs | Apache-2.0 |
| [snyk](https://snyk.io/) | Find, fix, and monitor vulnerabilities in open source dependencies | `snyk` | 1.1310.0<br>2026-12-18 | ★ 5.7k<br>↓ 3.4M | 396 contributors<br>40 open PRs | Apache-2.0 |



<a id="testing-and-quality"></a>

## Testing & Quality

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [cypress](https://www.cypress.io/) | End-to-end testing framework for anything that runs in a browser | `cypress` | 16.6.0<br>2026-12-15 | ★ 51.1k<br>↓ 32.1M | 569 contributors<br>59 open PRs | MIT |
| [jest](https://jestjs.io/) | Delightful JavaScript testing framework with a focus on simplicity | `jest` | 30.5.2<br>2026-09-18 | ★ 45.4k<br>↓ 267.1M | 1.7k contributors<br>166 open PRs | MIT |
| [mocha](https://mochajs.org/) | Feature-rich JavaScript test framework running on Node.js | `mocha` | 12.0.3<br>2026-10-01 | ★ 22.9k<br>↓ 63M | 628 contributors<br>67 open PRs | MIT |
| [playwright](https://playwright.dev/) | Reliable end-to-end testing across all modern browsers | `playwright` | 1.66.1<br>2026-12-17 | ★ 103.2k<br>↓ 808.2M | 839 contributors<br>6 open PRs | Apache-2.0 |
| [vitest](https://vitest.dev/) | Blazing fast unit-test framework powered by Vite | `vitest` | 5.1.2<br>2026-11-25 | ★ 17.6k<br>↓ 847.6M | 854 contributors<br>39 open PRs | MIT |


<details>
<summary>playwright examples</summary>

Install the browser binaries required by Playwright

```sh
bunx playwright install
```

</details>



<a id="typescript-tools"></a>

## TypeScript Tools

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [ts-node](https://typestrong.org/ts-node/) | TypeScript execution and REPL for Node.js | `ts-node`, `ts-node-esm`, `ts-node-script`, `ts-node-transpile-only` | 10.9.2<br>2023-12-08 | ★ 13.1k<br>↓ 257.7M | 109 contributors<br>40 open PRs | MIT<br>**Quiet** |
| [tsx](https://tsx.is/) | Run TypeScript and ESM files directly — drop-in node replacement | `tsx` | 4.23.16<br>2026-12-12 | ★ 12.2k<br>↓ 640.2M | 59 contributors<br>49 open PRs | MIT |
| [typescript](https://www.typescriptlang.org/) | TypeScript language compiler | `tsc` | 7.1.2<br>2026-12-17 | ★ 112.1k<br>↓ 1.9B | 1.1k contributors<br>364 open PRs | Apache-2.0 |


<details>
<summary>typescript examples</summary>

Generate a tsconfig.json in the current directory

```sh
bunx --package typescript tsc --init
```

</details>



<a id="performance-and-monitoring"></a>

## Performance & Monitoring

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [clinic](https://clinicjs.org/) | Diagnose Node.js performance issues with flame graphs and heap analysis | `clinic` | 13.0.0<br>2023-06-28 | ★ 5.9k<br>↓ 268.8k | 39 contributors<br>5 open PRs | MIT<br>**Quiet** |
| [lighthouse](https://developer.chrome.com/docs/lighthouse/overview) | Automated tool for improving quality of web pages | `lighthouse`, `chrome-debug`, `smokehouse` | 13.9.1<br>2026-12-19 | ★ 31.4k<br>↓ 36.1M | 418 contributors<br>48 open PRs | Apache-2.0 |
| [size-limit](https://github.com/ai/size-limit) | Keep your JavaScript and CSS bundle size small | `size-limit` | 14.3.0<br>2026-10-22 | ★ 7k<br>↓ 9.7M | 106 contributors<br>2 open PRs | MIT |
| [webpack-bundle-analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer) | Visualize the size of webpack output files with an interactive treemap | `webpack-bundle-analyzer` | 5.4.3<br>2026-11-15 | ★ 12.6k<br>↓ 66.6M | 96 contributors<br>10 open PRs | MIT |


<details>
<summary>lighthouse examples</summary>

Run an audit on a URL and open the report in the browser

```sh
bunx lighthouse https://example.com --view
```

</details>



<a id="utilities"></a>

## Utilities

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [http-server](https://github.com/http-party/http-server) | Simple, zero-configuration command-line HTTP server | `http-server` | 14.1.1<br>2022-05-31 | ★ 14.2k<br>↓ 37.5M | 120 contributors<br>36 open PRs | MIT<br>**Quiet** |
| [kill-port](https://github.com/tiaanduplessis/kill-port) | Kill the process bound to a given port | `kill-port` | 2.0.1<br>2022-06-21 | ★ 573<br>↓ 11.6M | 12 contributors<br>6 open PRs | MIT<br>**Quiet** |
| [localtunnel](https://theboroer.github.io/localtunnel-www/) | Expose your localhost to the world for easy testing and sharing | `lt` | 2.0.2<br>2021-09-18 | ★ 22.5k<br>↓ 3.1M | 36 contributors<br>17 open PRs | MIT<br>**Quiet** |
| [npkg](https://github.com/wearefractal/npkg) | Legacy installer generator for Node.js applications; requires tar, Java, and Python to build installers, and Java to run them | `npkg` | 0.0.6<br>2011-10-04 | ★ 53<br>↓ 70 | 1 contributor<br>0 open PRs | MIT<br>**Quiet** |
| [serve](https://github.com/vercel/serve) | Static file serving and directory listing | `serve` | 14.2.8<br>2026-11-13 | ★ 9.9k<br>↓ 21.1M | 96 contributors<br>25 open PRs | MIT |


<details>
<summary>kill-port examples</summary>

Kill whatever process is listening on port 3000

```sh
bunx kill-port 3000
```

</details>


<details>
<summary>npkg examples</summary>

Generate installers from an application directory containing package.json; legacy tool, current-platform compatibility is unverified

```sh
bunx npkg ./my-app ./installers
```

</details>


<details>
<summary>serve examples</summary>

Serve the contents of a build directory over HTTP

```sh
bunx serve ./dist
```

</details>



<a id="version-control-and-git"></a>

## Version Control & Git

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [commitizen](https://commitizen-tools.github.io/commitizen/) | Create commits that follow a specified format — interactive CLI | `cz`, `git-cz`, `commitizen` | 6.1.0<br>2026-12-11 | ★ 17.5k<br>↓ 9.9M | 100 contributors<br>12 open PRs | MIT |
| [husky](https://typicode.github.io/husky/) | Modern native Git hooks made easy | `husky` | 9.1.7<br>2024-11-18 | ★ 35.4k<br>↓ 226.9M | 134 contributors<br>33 open PRs | MIT<br>**Quiet** |
| [lint-staged](https://github.com/lint-staged/lint-staged) | Run linters against staged git files | `lint-staged` | 17.7.1<br>2026-12-20 | ★ 14.7k<br>↓ 185.2M | 169 contributors<br>2 open PRs | MIT |
| [semantic-release](https://semantic-release.gitbook.io/) | Fully automated version management and package publishing | `semantic-release` | 26.0.3<br>2026-12-18 | ★ 24.2k<br>↓ 18.8M | 261 contributors<br>74 open PRs | MIT |



<a id="miscellaneous"></a>

## Miscellaneous

| Name | Description | Executable(s) | Latest release | Popularity | Activity | License and labels |
|:-----|:------------|:--------------|:---------------|:-----------|:---------|:-------------------|
| [cowsay](https://github.com/piuccio/cowsay) | Configurable talking cow (and other characters) for the terminal | `cowsay`, `cowthink` | 1.6.0<br>2024-01-26 | ★ 1.3k<br>↓ 1.5M | 27 contributors<br>6 open PRs | MIT<br>**Quiet** |
| [figlet-cli](https://github.com/patorjk/figlet-cli) | Create large ASCII text banners in the terminal | `figlet` | 0.3.0<br>2025-04-12 | ★ 134<br>↓ 11.8k | 5 contributors<br>2 open PRs | **Quiet** |


<details>
<summary>cowsay examples</summary>

Print a cow saying a message

```sh
bunx cowsay Hello from bunx
```

</details>




## Contributing

Feel free to contribute by opening a pull request with your favorite JavaScript / TypeScript CLI
tools that can be run via `bunx` or `npx`!
Please make sure to follow the <a href="CONTRIBUTING.md">contribution guidelines</a> and adhere to the <a href="CODE_OF_CONDUCT.md">code of conduct</a>.
Please also check the <a href="https://github.com/carlosferreyra/awesome-bunx/issues">issues</a> for any open issues or discussions related to the project.

## License

This project is licensed under the MIT License - see the <a href="LICENSE">LICENSE</a> file for details.
