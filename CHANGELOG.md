# Changelog

## [0.25.1](https://github.com/kavo-labs/kavo/compare/v0.25.0...v0.25.1) (2026-12-12)


### CI

* bump pnpm/action-setup from 6.1.0 to 6.1.1 ([#570](https://github.com/kavo-labs/kavo/issues/570)) ([c794e59](https://github.com/kavo-labs/kavo/commit/c794e59fa3182bbd1a063d293b26e982da3f3cd9))
* bump the codeql-action group to 4.39.5 ([#569](https://github.com/kavo-labs/kavo/issues/569)) ([30e8b2d](https://github.com/kavo-labs/kavo/commit/30e8b2db84343e43d4ebbd9f0ad41ebacc5c79fd))

## [0.25.0](https://github.com/kavo-labs/kavo/compare/v0.24.0...v0.25.0) (2026-12-05)


### ⚠ BREAKING CHANGES

* **core:** a client request with withDeleted=true or onlyDeleted=true is a 400 unless the entity, or the operation, sets delete: { allowDeletedReads: true }.

### Features

* **nest:** accept guards on the zero-config MCP and GraphQL routes ([#535](https://github.com/kavo-labs/kavo/issues/535)) ([48073a8](https://github.com/kavo-labs/kavo/commit/48073a824990f5e814d8076654c96e95675b4f17)), closes [#498](https://github.com/kavo-labs/kavo/issues/498)


### Bug Fixes

* **core:** cap select.default at a registered output DTO ([#544](https://github.com/kavo-labs/kavo/issues/544)) ([a6211a2](https://github.com/kavo-labs/kavo/commit/a6211a220e3abf0622441d809955f234f8bbd307)), closes [#514](https://github.com/kavo-labs/kavo/issues/514)
* **core:** gate a client's withDeleted and onlyDeleted behind an opt-in ([#541](https://github.com/kavo-labs/kavo/issues/541)) ([7bee298](https://github.com/kavo-labs/kavo/commit/7bee29832efcb19aa2b99021854f329cca44d878)), closes [#517](https://github.com/kavo-labs/kavo/issues/517)
* **core:** keep a __proto__-named field or relation an own key on writes ([#539](https://github.com/kavo-labs/kavo/issues/539)) ([f867bef](https://github.com/kavo-labs/kavo/commit/f867bef97ff3b7cea8cf48c93d84d0b9236c9741)), closes [#533](https://github.com/kavo-labs/kavo/issues/533)
* **core:** narrow findOne by filter.apply only, and other follow-ups to [#529](https://github.com/kavo-labs/kavo/issues/529) ([#530](https://github.com/kavo-labs/kavo/issues/530)) ([fd1084a](https://github.com/kavo-labs/kavo/commit/fd1084aebd4da55a8405679eea6c96eb1377465a)), closes [#490](https://github.com/kavo-labs/kavo/issues/490)
* **core:** reject an object sent as a scalar column's value ([#562](https://github.com/kavo-labs/kavo/issues/562)) ([93ec541](https://github.com/kavo-labs/kavo/commit/93ec541bae638001ad615adf2bce4177b5195d7c)), closes [#519](https://github.com/kavo-labs/kavo/issues/519)
* **core:** union select.apply into select.default ([#546](https://github.com/kavo-labs/kavo/issues/546)) ([d450ad0](https://github.com/kavo-labs/kavo/commit/d450ad09ebafc32cb370a1a47a5dec207fb8abe1)), closes [#545](https://github.com/kavo-labs/kavo/issues/545)
* **graphql:** keep service-only operations off the schema ([#547](https://github.com/kavo-labs/kavo/issues/547)) ([82178ea](https://github.com/kavo-labs/kavo/commit/82178ea2d580d4cdfb89734d92d4d172a47befa8)), closes [#531](https://github.com/kavo-labs/kavo/issues/531)
* harden id handling, row scoping, relation operations and query validation ([#529](https://github.com/kavo-labs/kavo/issues/529)) ([8ab4ab8](https://github.com/kavo-labs/kavo/commit/8ab4ab859e0fbeb1264e0b563b71c85f27e45862)), closes [#490](https://github.com/kavo-labs/kavo/issues/490)
* harden input handling and CI supply chain from the Phase 1 security audit ([#526](https://github.com/kavo-labs/kavo/issues/526)) ([2520667](https://github.com/kavo-labs/kavo/commit/2520667fa9d1295593eb005ee619f97d23b9e58d)), closes [#510](https://github.com/kavo-labs/kavo/issues/510) [#511](https://github.com/kavo-labs/kavo/issues/511) [#512](https://github.com/kavo-labs/kavo/issues/512) [#521](https://github.com/kavo-labs/kavo/issues/521) [#525](https://github.com/kavo-labs/kavo/issues/525) [#490](https://github.com/kavo-labs/kavo/issues/490)
* **mcp:** answer a non-Kavo error with a generic tool result ([#542](https://github.com/kavo-labs/kavo/issues/542)) ([cc46daa](https://github.com/kavo-labs/kavo/commit/cc46daa19267a6dd0c21052f7579d1d870785ee0)), closes [#523](https://github.com/kavo-labs/kavo/issues/523)
* **nest:** write design:paramtypes for every generated handler ([#564](https://github.com/kavo-labs/kavo/issues/564)) ([#565](https://github.com/kavo-labs/kavo/issues/565)) ([30f0f14](https://github.com/kavo-labs/kavo/commit/30f0f143ec81f799a7395e5d7a0447f6016f3da3))


### Documentation

* add an adopter security guide ([#536](https://github.com/kavo-labs/kavo/issues/536)) ([62cc5ac](https://github.com/kavo-labs/kavo/commit/62cc5ac6b0c0447d335f3ae876b93d7e6083cf94)), closes [#497](https://github.com/kavo-labs/kavo/issues/497)


### Tests

* add the shared security conformance testkit and run it on every adapter and surface ([#528](https://github.com/kavo-labs/kavo/issues/528)) ([bb68bd9](https://github.com/kavo-labs/kavo/commit/bb68bd9aabf2a4ec5edea761f5452842894fd1b9)), closes [#527](https://github.com/kavo-labs/kavo/issues/527) [#491](https://github.com/kavo-labs/kavo/issues/491)
* **core:** fuzz the wire query normalizer and the JSON Patch parser ([#532](https://github.com/kavo-labs/kavo/issues/532)) ([58b8564](https://github.com/kavo-labs/kavo/commit/58b8564842fc35a116b27754b062882b33b39d58)), closes [#494](https://github.com/kavo-labs/kavo/issues/494)


### CI

* add CodeQL and Kavo-specific Semgrep rules ([#506](https://github.com/kavo-labs/kavo/issues/506)) ([2b01450](https://github.com/kavo-labs/kavo/commit/2b014504735898cd4350aa2861b497fb2e6c21c1)), closes [#495](https://github.com/kavo-labs/kavo/issues/495)
* schedule a quarterly security re-audit and pin the auditor to every package ([#537](https://github.com/kavo-labs/kavo/issues/537)) ([3d0c2c1](https://github.com/kavo-labs/kavo/commit/3d0c2c1f81c90cd9abdec9d3f35a8f460579d497)), closes [#499](https://github.com/kavo-labs/kavo/issues/499)

## [0.24.0](https://github.com/kavo-labs/kavo/compare/v0.23.4...v0.24.0) (2026-09-30)


### ⚠ BREAKING CHANGES

* **core:** an app that associated a to-many relation through a body without configuration must now opt in.

### Features

* **docs:** generate a committed docs7/ site for Docs7 from the VitePress docs ([5702556](https://github.com/kavo-labs/kavo/commit/57025562f62a9b0a1bc65a7c5fc3dd23a5a4f82c))


### Bug Fixes

* **core:** make to-many relation association opt-in ([02c3abc](https://github.com/kavo-labs/kavo/commit/02c3abc83a04d38bf919922035221720097799bf))
* **docs:** emit docs.json into the VitePress build so /docs.json is served ([3449339](https://github.com/kavo-labs/kavo/commit/344933925228248acb61547b56138c5daf56b98c))
* **docs:** point docs.json at the Docs7 schema ([7b40f36](https://github.com/kavo-labs/kavo/commit/7b40f36f1bbeeb8e3fe2d6e5f37d8543f672acff))


### Documentation

* add an llms.txt hero button to the landing page ([#488](https://github.com/kavo-labs/kavo/issues/488)) ([7f80335](https://github.com/kavo-labs/kavo/commit/7f80335faa7167b400a75761f38e76f7be3d62aa))
* add Mintlify docs.json mirroring the VitePress sidebar ([#487](https://github.com/kavo-labs/kavo/issues/487)) ([bbce06a](https://github.com/kavo-labs/kavo/commit/bbce06a361cb40154a51ae819b382712c093d2e1))
* link llms.txt from the landing page ([#485](https://github.com/kavo-labs/kavo/issues/485)) ([d595cb0](https://github.com/kavo-labs/kavo/commit/d595cb02cbc6140b7e72b9945e7d3712a97f68e3))
* make docs/ MDX-compatible so Docs7 can build it directly ([4279e1e](https://github.com/kavo-labs/kavo/commit/4279e1e45b0f4536e23b71c31551197e1c6898b5))
* **security:** state supported versions as a policy instead of a pinned line ([b570951](https://github.com/kavo-labs/kavo/commit/b570951fc4304534eefa9d354b8d2275bc0be03a)), closes [#492](https://github.com/kavo-labs/kavo/issues/492)


### Tests

* **next-prisma:** add an attacker-input security e2e suite, and fix what it found ([dc2b11d](https://github.com/kavo-labs/kavo/commit/dc2b11d068644a96aecef68ac97cf7e30674d872)), closes [#493](https://github.com/kavo-labs/kavo/issues/493)


### CI

* add CodeQL code-scanning workflow ([9521c1b](https://github.com/kavo-labs/kavo/commit/9521c1b51c22856aa6a19bf5e0abbf551c6e5fdb)), closes [#507](https://github.com/kavo-labs/kavo/issues/507)
* add OpenSSF Scorecard workflow and README badge ([60fcec9](https://github.com/kavo-labs/kavo/commit/60fcec973b067a5a5647d92f8c347ceed06a8610)), closes [#496](https://github.com/kavo-labs/kavo/issues/496)
* collapse release-please extra-files into one glob ([c7a4750](https://github.com/kavo-labs/kavo/commit/c7a4750e9ebc9a5cd67c424e05206a6fe5396ae1))
* remove the autoformat workflow ([4af5c40](https://github.com/kavo-labs/kavo/commit/4af5c4093940431f9576a0ad12c5a9582a3626e2)), closes [#496](https://github.com/kavo-labs/kavo/issues/496)
* split release-please tag/publish hand-off and slow the polling schedule ([c2c29b5](https://github.com/kavo-labs/kavo/commit/c2c29b5832d546a9bdf9a84c10452ae383a7555d))

## [0.23.4](https://github.com/kavo-labs/kavo/compare/v0.23.3...v0.23.4) (2026-09-20)


### Bug Fixes

* **nest:** overlay entity class-validator constraints on schema.input's field-array body docs ([4303b5a](https://github.com/kavo-labs/kavo/commit/4303b5a036962ccc0bf9362e51f3751940908acd))

## [0.23.3](https://github.com/kavo-labs/kavo/compare/v0.23.2...v0.23.3) (2026-09-20)


### Bug Fixes

* **nest:** type schema.output field-array shorthand from ORM metadata ([0dc72c4](https://github.com/kavo-labs/kavo/commit/0dc72c47d2a3968384563f2b15d9a9cbf380545a))


### Documentation

* add design spec for OpenAPI 3.1/3.2 support in @kavo/nest ([5be211c](https://github.com/kavo-labs/kavo/commit/5be211cfa49e501285514c689d5fdc34e62cf4cd))


### Tests

* **nest:** extend swagger validation-schema coverage ([9c737e8](https://github.com/kavo-labs/kavo/commit/9c737e8aea7b6be7f6d4ad73f8483a68d4de5677))

## [0.23.2](https://github.com/kavo-labs/kavo/compare/v0.23.1...v0.23.2) (2026-09-20)


### Features

* **nest:** add a reusable static-swagger.json generator ([93ff0ce](https://github.com/kavo-labs/kavo/commit/93ff0ce2664e198bd1384b46cff4ed5c00e213ee))

## [0.23.1](https://github.com/kavo-labs/kavo/compare/v0.23.0...v0.23.1) (2026-09-20)


### Features

* **nest:** document array item types and class-validator/Zod rules in Swagger ([39e3038](https://github.com/kavo-labs/kavo/commit/39e30383e9bf797987810466bb7de839d036706d))

## [0.23.0](https://github.com/kavo-labs/kavo/compare/v0.22.3...v0.23.0) (2026-09-19)


### ⚠ BREAKING CHANGES

* remove dto config key; schema absorbs it ([#475](https://github.com/kavo-labs/kavo/issues/475))

### Features

* **core,next:** auto-discover entities from the root KavoInstance ([d011ac4](https://github.com/kavo-labs/kavo/commit/d011ac4d3944cc2f7620aa87a730e06631d68a58)), closes [#457](https://github.com/kavo-labs/kavo/issues/457)
* **core:** add schema config as the source of truth for dto and validation ([18f7abf](https://github.com/kavo-labs/kavo/commit/18f7abf17f0c0fb99b21ddd6177e8b6a9ed07528)), closes [#464](https://github.com/kavo-labs/kavo/issues/464)
* **core:** replace create/update config with a unified set shorthand ([439aa8a](https://github.com/kavo-labs/kavo/commit/439aa8a5bad5dffa341ad337c3762ec90963e126)), closes [#477](https://github.com/kavo-labs/kavo/issues/477)
* **core:** support single-schema shorthand for schema.input/output ([b58fca2](https://github.com/kavo-labs/kavo/commit/b58fca2d4aa40ea9fdce8eff9b982c1b0ed6534a))
* **core:** wire schema into config resolution and the engine pipeline ([#468](https://github.com/kavo-labs/kavo/issues/468)) ([9c35c5b](https://github.com/kavo-labs/kavo/commit/9c35c5bbe6edb32678b79f4b6f82bd76dd0720ee))
* **example-next-prisma:** add Review entity with full per-slot schema config ([01b8481](https://github.com/kavo-labs/kavo/commit/01b8481f6ed3a06f76e825ca20802340cfa323a4))
* **nest,graphql,mcp:** migrate OpenAPI/class-validator/graphql/mcp off dto onto schema ([#469](https://github.com/kavo-labs/kavo/issues/469)) ([f0ffd0b](https://github.com/kavo-labs/kavo/commit/f0ffd0b3e2e3ebf02718237324a6b46a6bf4f2ce))
* **prisma:** generate marker classes and an entities export from the DMMF ([#461](https://github.com/kavo-labs/kavo/issues/461)) ([76fd5fe](https://github.com/kavo-labs/kavo/commit/76fd5fe0b096b0a1977a74983801294647162510))
* remove dto config key; schema absorbs it ([#475](https://github.com/kavo-labs/kavo/issues/475)) ([d563ecb](https://github.com/kavo-labs/kavo/commit/d563ecbe6f9ad72a3b1c3fbd97054fabaec6172b))
* **schema:** add author and book schemas with validation using zod ([d1f8a17](https://github.com/kavo-labs/kavo/commit/d1f8a17ac991c0a383dc588b5e27214b942650f3))


### Refactoring

* **api:** simplify handler creation by using kavo directly ([72bcc3c](https://github.com/kavo-labs/kavo/commit/72bcc3cbbd004a9f542ef8dd98e73f4a902f5c19))
* **example-next-prisma:** use single-schema shorthand in author and book ([8a9c2aa](https://github.com/kavo-labs/kavo/commit/8a9c2aa85093b4ee707b2a372b91c00b8d577962))


### Documentation

* add design spec for removing dto in favor of schema ([6de5c8d](https://github.com/kavo-labs/kavo/commit/6de5c8d5c17eba1288ff011b0500f9939d0bd4c0))
* add implementation plan for removing dto in favor of schema ([9ab352f](https://github.com/kavo-labs/kavo/commit/9ab352f667ec0f33742b58358c37e6df832f8aed))
* audit and fix stale create/update references from issue [#476](https://github.com/kavo-labs/kavo/issues/476) ([#478](https://github.com/kavo-labs/kavo/issues/478)) ([b2fea76](https://github.com/kavo-labs/kavo/commit/b2fea762cc1cdacfa20663463bef0b343227ebff))
* prune superseded ADRs and fix stale computed-field references ([#471](https://github.com/kavo-labs/kavo/issues/471)) ([a49e33c](https://github.com/kavo-labs/kavo/commit/a49e33cd2e4d36e769c13510a5bba3d2c1e3293d))
* restructure examples/next-prisma to idiomatic App Router layout ([#456](https://github.com/kavo-labs/kavo/issues/456)) ([1309af3](https://github.com/kavo-labs/kavo/commit/1309af3ac3b819a3122f60c9d98a16f5617392b7)), closes [#455](https://github.com/kavo-labs/kavo/issues/455)
* sync architecture docs with the field-group config schema and add @kavo/next ([4d47d93](https://github.com/kavo-labs/kavo/commit/4d47d9344cfe4423f6844e1d099322935f3921d4)), closes [#473](https://github.com/kavo-labs/kavo/issues/473)


### Tests

* **nest,mcp:** cover schema-driven branches PR [#469](https://github.com/kavo-labs/kavo/issues/469) left untested ([#472](https://github.com/kavo-labs/kavo/issues/472)) ([5a248c7](https://github.com/kavo-labs/kavo/commit/5a248c7c49a754de542fd398ae42f4c9af2662c4))

## [0.22.3](https://github.com/kavo-labs/kavo/compare/v0.22.2...v0.22.3) (2026-09-17)


### CI

* publish packages as one flat parallel matrix ([c5bc8e7](https://github.com/kavo-labs/kavo/commit/c5bc8e7883307c445e8195d7d637cbb206666251))

## [0.22.2](https://github.com/kavo-labs/kavo/compare/v0.22.1...v0.22.2) (2026-09-17)


### CI

* split npm publish into per-package jobs by dependency tier ([51b3ad2](https://github.com/kavo-labs/kavo/commit/51b3ad22c85a5f4a37899eddc9b6575d1b3af32b))

## [0.22.1](https://github.com/kavo-labs/kavo/compare/v0.22.0...v0.22.1) (2026-09-17)


### Documentation

* update README to include realtime transport details for @kavo/sse ([28fbc98](https://github.com/kavo-labs/kavo/commit/28fbc9822a641d79e90d6db6e5c16cf6100c7d39))

## [0.22.0](https://github.com/kavo-labs/kavo/compare/v0.21.4...v0.22.0) (2026-09-17)


### Features

* **docs:** add Next.js icon to landing page tool strip ([ca9ff10](https://github.com/kavo-labs/kavo/commit/ca9ff103e7938e360869675677d9cb6eb968b40c))
* **docs:** group landing page tool icons by category, add MCP icon ([b3cdcd7](https://github.com/kavo-labs/kavo/commit/b3cdcd7f5c8b4b8fe4705e6936cfd03425c9a2f8))
* **next:** add @kavo/next — App Router binding for the Next.js catch-all route ([#449](https://github.com/kavo-labs/kavo/issues/449)) ([9086d2b](https://github.com/kavo-labs/kavo/commit/9086d2b5a1cbaf0fe46a3fc272bfe4cbe7257e61))
* **prisma:** support Prisma 7 with generated metadata ([d5e6f8c](https://github.com/kavo-labs/kavo/commit/d5e6f8c6ad05611321567d0dc3769114618449f9))


### Bug Fixes

* **docs:** remove unresolved merge conflict markers in peer-dependencies ([33cd80b](https://github.com/kavo-labs/kavo/commit/33cd80b9683f084046fa0528039da8728ff5e6b1))
* remove private flag from package.json ([d0d60e2](https://github.com/kavo-labs/kavo/commit/d0d60e2295103dadea0328a5483274b109378713))
* wire @kavo/next into the release and publish pipeline ([c668e3c](https://github.com/kavo-labs/kavo/commit/c668e3c3e384afa9abf5cf8cb56d07493abb3bfa))


### Documentation

* **next:** remove npm publish warning from installation instructions ([66c56dd](https://github.com/kavo-labs/kavo/commit/66c56dd8fbdeb91dba30e9d5f93c9b2b156ad248))
* restructure README packages section and drop non-npm install instructions ([761fcd3](https://github.com/kavo-labs/kavo/commit/761fcd336f04c5cc7344e9494682a4c011f03f24))


### Chores

* release ([78754a5](https://github.com/kavo-labs/kavo/commit/78754a51268eee4f81a11c47dee79e829aba4976))

## [0.21.4](https://github.com/kavo-labs/kavo/compare/v0.21.3...v0.21.4) (2026-09-14)


### Features

* **core,nest:** structured per-field errors[] for validation failures ([8968857](https://github.com/kavo-labs/kavo/commit/89688570958b7bbf8f5addc3a87bc0135205edbf)), closes [#437](https://github.com/kavo-labs/kavo/issues/437)


### CI

* schedule Dependabot updates monthly ([c930a98](https://github.com/kavo-labs/kavo/commit/c930a988f1c9a30baa36713ba9a41676fedba60c))

## [0.21.3](https://github.com/kavo-labs/kavo/compare/v0.21.2...v0.21.3) (2026-09-14)


### Features

* **core:** let a custom operation publish a realtime event ([#429](https://github.com/kavo-labs/kavo/issues/429)) ([1569c88](https://github.com/kavo-labs/kavo/commit/1569c8861ef59e829244595ea5544c58b4926fd1))
* **docs:** clarify optional handler for custom operations in SKILL.md ([b339ddf](https://github.com/kavo-labs/kavo/commit/b339ddf8af68c444553c0b70823ed87c64596ec6))
* **nest:** widen NestJS peer range to include v12 ([#436](https://github.com/kavo-labs/kavo/issues/436)) ([c0be6f1](https://github.com/kavo-labs/kavo/commit/c0be6f1253c63b17b941bd594dc67c19c4028d2a))


### Documentation

* sync config reference and add-config-key skill with the issue [#386](https://github.com/kavo-labs/kavo/issues/386) field-group schema ([39d8676](https://github.com/kavo-labs/kavo/commit/39d867645ed7e97a03b1c1b7bf13d8f467e7d953))

## [0.21.2](https://github.com/kavo-labs/kavo/compare/v0.21.1...v0.21.2) (2026-09-09)


### Features

* **core:** allow handler-less custom operations (issue [#424](https://github.com/kavo-labs/kavo/issues/424)) ([3a1b21f](https://github.com/kavo-labs/kavo/commit/3a1b21f35222c155d41a3907092eeafed1bc6759))

## [0.21.1](https://github.com/kavo-labs/kavo/compare/v0.21.0...v0.21.1) (2026-09-08)


### Features

* add benchmark suite and documentation ([2a4eac4](https://github.com/kavo-labs/kavo/commit/2a4eac4996d42a57d051f835179f005e6f3d4e41))
* **core,typeorm,prisma,mongoose,mikroorm,nest:** add identifier config key for the …One lookup axis ([e828eef](https://github.com/kavo-labs/kavo/commit/e828eef5f181e47adda8a2a39748cc0278d4b95c)), closes [#419](https://github.com/kavo-labs/kavo/issues/419)


### Documentation

* add SECURITY.md ([fd5ae42](https://github.com/kavo-labs/kavo/commit/fd5ae42eee4bf52940be8b178c2f8d9b52ab9cec))

## [0.21.0](https://github.com/kavo-labs/kavo/compare/v0.20.0...v0.21.0) (2026-09-06)


### ⚠ BREAKING CHANGES

* **core:** `KavoSettings.authorization` and the `AuthorizationSettings` type are removed from `@kavo/core`. Configs setting `authorization: { required: true }` at any scope must drop it and configure `policy` explicitly where a default-deny posture is wanted.
* **core,nest:** `arrayMutation: { strategy: S }` plus `relations: { edges: { r: { write: true } } }` becomes `relations: { r: { write: { strategy: S } } }`. `relations: { edges: { r: { maxDepth, strategy } } }` becomes `relations: { r: { read: { maxDepth, strategy } } }`. A global arrayMutation default has no replacement — each entity names the strategy on the relation.

### Features

* **core,nest:** fold arrayMutation and relations.edges into EntityConfig.relations ([#404](https://github.com/kavo-labs/kavo/issues/404)) ([#405](https://github.com/kavo-labs/kavo/issues/405)) ([36d94e6](https://github.com/kavo-labs/kavo/commit/36d94e64cfb09f2b6b05d4e5d7e56ba2a82721b9))
* **core:** add KAVO_PAGINATION_NOT_ADVANCING for the cursor advance guard ([#420](https://github.com/kavo-labs/kavo/issues/420)) ([a703481](https://github.com/kavo-labs/kavo/commit/a7034811a1c975ba2a5a1a94416808a601724976))
* **core:** raise FieldPath default recursion cap from 3 to 5 ([#418](https://github.com/kavo-labs/kavo/issues/418)) ([a5bf872](https://github.com/kavo-labs/kavo/commit/a5bf872896b44880c220b707bc1d0719ba9c1570))
* **core:** remove the authorization.required default-deny switch ([#414](https://github.com/kavo-labs/kavo/issues/414)) ([30fb681](https://github.com/kavo-labs/kavo/commit/30fb681a806dafeeb7e2fadddb37aa15f899c53f))


### Bug Fixes

* **core:** narrow the per-operation settings scope ([#416](https://github.com/kavo-labs/kavo/issues/416)) ([9077852](https://github.com/kavo-labs/kavo/commit/90778529fbaa320165fda94f61891ef225e98b4d))


### CI

* bump actions/checkout from 4 to 7 ([#407](https://github.com/kavo-labs/kavo/issues/407)) ([376bf1e](https://github.com/kavo-labs/kavo/commit/376bf1efbfbfb7d3e6aebbcf59351bb3d3c1089d))
* bump actions/setup-node from 4 to 7 ([#408](https://github.com/kavo-labs/kavo/issues/408)) ([26f13cd](https://github.com/kavo-labs/kavo/commit/26f13cdf17809f3e3601ab7857e74a6cc938d8d5))
* bump pnpm/action-setup from 4 to 6 ([#409](https://github.com/kavo-labs/kavo/issues/409)) ([dfba960](https://github.com/kavo-labs/kavo/commit/dfba9607e49fef6d1921822ee087ec9532a28c46))

## [0.20.0](https://github.com/kavo-labs/kavo/compare/v0.19.0...v0.20.0) (2026-09-06)


### ⚠ BREAKING CHANGES

* **core,typeorm,prisma,mongoose,mikroorm,nest:** the softDelete config key is renamed to delete. Update any `@Kavo(Entity, { softDelete: ... })` or KavoModule global defaults to use `delete` instead; the value shape is unchanged.
* **core:** replace computed fields with ORM-derived virtual fields ([#396](https://github.com/kavo-labs/kavo/issues/396))

### Features

* **core:** replace computed fields with ORM-derived virtual fields ([#396](https://github.com/kavo-labs/kavo/issues/396)) ([4d5caad](https://github.com/kavo-labs/kavo/commit/4d5caade4592d8cf0f6aef3955d6849dcda5866b))


### Bug Fixes

* **core:** exclude derived fields from the writable-field universe ([#400](https://github.com/kavo-labs/kavo/issues/400)) ([20a34e9](https://github.com/kavo-labs/kavo/commit/20a34e90950dcac7f1186b53d38c42ae030232cb))


### Refactoring

* **core,typeorm,prisma,mongoose,mikroorm,nest:** rename softDelete settings key to delete ([#403](https://github.com/kavo-labs/kavo/issues/403)) ([cefca13](https://github.com/kavo-labs/kavo/commit/cefca134e1bccffce90b84af7754b877b27ce78a))

## [0.19.0](https://github.com/kavo-labs/kavo/compare/v0.18.0...v0.19.0) (2026-09-05)


### ⚠ BREAKING CHANGES

* **core,nest:** move create/update fields shorthand out of dto ([#389](https://github.com/kavo-labs/kavo/issues/389))

### Features

* **core:** add apply to create/update config, closing the write-side scoping gap ([#391](https://github.com/kavo-labs/kavo/issues/391), [#138](https://github.com/kavo-labs/kavo/issues/138)) ([#392](https://github.com/kavo-labs/kavo/issues/392)) ([f8bc54c](https://github.com/kavo-labs/kavo/commit/f8bc54c0f67ce424a1e5d8194a3ad845e263c011))
* **core:** add filter.default for symmetry with sort/select/include ([#395](https://github.com/kavo-labs/kavo/issues/395)) ([62b8d97](https://github.com/kavo-labs/kavo/commit/62b8d97b77e94c7505a5712b447397cd11fbe2fb))


### Refactoring

* **core,nest:** move create/update fields shorthand out of dto ([#389](https://github.com/kavo-labs/kavo/issues/389)) ([67d205d](https://github.com/kavo-labs/kavo/commit/67d205d1a4c141d04417ceac2866d25ba24cb01a))


### Documentation

* update creatable/updatable references to create.fields/update.fields ([#393](https://github.com/kavo-labs/kavo/issues/393)) ([cbdeb54](https://github.com/kavo-labs/kavo/commit/cbdeb54c22d1ee4a410b38d1bb5103a0559a46c8))

## [0.18.0](https://github.com/kavo-labs/kavo/compare/v0.17.3...v0.18.0) (2026-09-05)


### ⚠ BREAKING CHANGES

* **core:** give cache one spelling for "off" — ttl presence is the switch ([#383](https://github.com/kavo-labs/kavo/issues/383))
* **core:** flatten KavoSettings — limits block and top-level search ([#381](https://github.com/kavo-labs/kavo/issues/381))
* **core:** add unified defaults block for sort, select, and include ([#379](https://github.com/kavo-labs/kavo/issues/379))
* missing-relation FK violations return 422, not 409 ([#369](https://github.com/kavo-labs/kavo/issues/369))
* **core:** a config that carried a relation-dotted allowlists.selectable entry now throws at bootstrap. Drop the entry, or restrict the relation on the target entity's own allowlists.selectable.

### Features

* add relation load strategy "key" — include a to-one relation as its FK id without a join ([#366](https://github.com/kavo-labs/kavo/issues/366)) ([8c85d1c](https://github.com/kavo-labs/kavo/commit/8c85d1c9b7309a733b23f124e447183262e8ae05))
* **core:** add unified defaults block for sort, select, and include ([#379](https://github.com/kavo-labs/kavo/issues/379)) ([8cf913b](https://github.com/kavo-labs/kavo/commit/8cf913bde1e515e7ebda72f06ed99eb933ec6510))
* **core:** flatten KavoSettings — limits block and top-level search ([#381](https://github.com/kavo-labs/kavo/issues/381)) ([b169f9d](https://github.com/kavo-labs/kavo/commit/b169f9d320b78722f81b41e3224ea67d6b7e74fa))
* **core:** remove the relation-dotted allowlists.selectable projection ceiling ([#362](https://github.com/kavo-labs/kavo/issues/362)) ([83c63cc](https://github.com/kavo-labs/kavo/commit/83c63cc8c812fd9035584e01557c23208b557114))
* missing-relation FK violations return 422, not 409 ([#369](https://github.com/kavo-labs/kavo/issues/369)) ([0aa766c](https://github.com/kavo-labs/kavo/commit/0aa766c693938f578d49d08fbe8b46aa20185121))


### Bug Fixes

* **ci:** lint commits with this repo's own commitlint, not a bundled one ([b45c7d4](https://github.com/kavo-labs/kavo/commit/b45c7d49640167106d98fcac7f4b918d6f571250)), closes [#384](https://github.com/kavo-labs/kavo/issues/384)
* **ci:** scope commitlint type-enum and pin breaking-change support ([#380](https://github.com/kavo-labs/kavo/issues/380)) ([ae15353](https://github.com/kavo-labs/kavo/commit/ae15353a9dcd477458ee5668bb49bc3150418e11))
* **core,typeorm:** close filter-security gaps from the [#367](https://github.com/kavo-labs/kavo/issues/367) review ([#370](https://github.com/kavo-labs/kavo/issues/370)) ([dabfd51](https://github.com/kavo-labs/kavo/commit/dabfd51d7cbb892c8f1c7c14d1e7049cfec689a0))


### Refactoring

* **core/nest:** rename allowlists config key to allowed ([#378](https://github.com/kavo-labs/kavo/issues/378)) ([ffed22a](https://github.com/kavo-labs/kavo/commit/ffed22a873e894e807e896251ee4b794d0a55199))
* **core:** give cache one spelling for "off" — ttl presence is the switch ([#383](https://github.com/kavo-labs/kavo/issues/383)) ([e3a46ef](https://github.com/kavo-labs/kavo/commit/e3a46efa6dac93bba0ee92adae6109e8ea49b0d4))


### Documentation

* **commit-lint:** document multiple comma-separated scopes ([#382](https://github.com/kavo-labs/kavo/issues/382)) ([a094441](https://github.com/kavo-labs/kavo/commit/a09444159e94668b3c43343a4be1d1377d9a488f))


### CI

* add commitlint GitHub Action for PR commit validation ([99d7a5e](https://github.com/kavo-labs/kavo/commit/99d7a5e85ec230f2e6d1e0d7ff035e9e155579cc))

## [0.17.3](https://github.com/kavo-labs/kavo/compare/v0.17.2...v0.17.3) (2026-08-31)


### Features

* **nest:** compose nested includable relations in the synthesized schema via shared $ref ([#358](https://github.com/kavo-labs/kavo/issues/358)) ([224edea](https://github.com/kavo-labs/kavo/commit/224edeab73cebd9f214b805e2ad1ff0aec4e479e))

## [0.17.2](https://github.com/kavo-labs/kavo/compare/v0.17.1...v0.17.2) (2026-08-31)


### Features

* **nest:** one-call setupKavoSwagger with correct route-registration order ([fe2cab0](https://github.com/kavo-labs/kavo/commit/fe2cab068d88188156af11b102ac0ee7418bfa64))


### Bug Fixes

* **nest:** type relation reference fields in synthesized Swagger schemas ([ee0fdb3](https://github.com/kavo-labs/kavo/commit/ee0fdb3eacd8cb52bb64c00bb46868f1c48836c5))

## [0.17.1](https://github.com/kavo-labs/kavo/compare/v0.17.0...v0.17.1) (2026-08-31)


### Bug Fixes

* **nest:** document includable relations in the synthesized response schema ([#350](https://github.com/kavo-labs/kavo/issues/350)) ([35cf193](https://github.com/kavo-labs/kavo/commit/35cf1936fb17400294b0cd68c716dc949c680d52))

## [0.17.0](https://github.com/kavo-labs/kavo/compare/v0.16.2...v0.17.0) (2026-08-31)


### ⚠ BREAKING CHANGES

* **core:** the `fields` / `fields[<relation>]` query parameter is renamed to `select` / `select[<relation>]` with no backward-compatible alias. `QueryContext.fields` and `NormalizedQueryContext.fields` are renamed to `select`.

### Features

* **core:** cap an included relation's projection from allowlists.selectable ([#345](https://github.com/kavo-labs/kavo/issues/345)) ([cf29d6b](https://github.com/kavo-labs/kavo/commit/cf29d6b5210c08c2b5c199a1175ba76d98b87eaf))
* **core:** rename the `fields` query parameter to `select` ([#347](https://github.com/kavo-labs/kavo/issues/347)) ([a048236](https://github.com/kavo-labs/kavo/commit/a0482369ca8b690b5d2f608c28bb48a082b9c291))

## [0.16.2](https://github.com/kavo-labs/kavo/compare/v0.16.1...v0.16.2) (2026-08-31)


### Bug Fixes

* **nest:** document relation properties in the synthesized fallback body schema ([#340](https://github.com/kavo-labs/kavo/issues/340)) ([ead5a23](https://github.com/kavo-labs/kavo/commit/ead5a23826be4b9b13bdf50c34c9767671ce28ba))

## [0.16.1](https://github.com/kavo-labs/kavo/compare/v0.16.0...v0.16.1) (2026-08-30)


### Documentation

* design spec for app context replacing principal ([4e43730](https://github.com/kavo-labs/kavo/commit/4e437308f01b8200228f512c93c97b5aa35305de))
* drop default policy accessors from app-context spec ([f8c5da4](https://github.com/kavo-labs/kavo/commit/f8c5da42365bf0a2d409f3f758aa4a288a9cd4ef))
* full principal removal, no compat, in app-context spec ([c25ec87](https://github.com/kavo-labs/kavo/commit/c25ec8716d69d6631108d796d36f930ba3fb969a))

## [0.16.0](https://github.com/kavo-labs/kavo/compare/v0.15.5...v0.16.0) (2026-08-30)


### ⚠ BREAKING CHANGES

* `KavoContext.principal`, `KavoContextInit.principal` and `KavoCallOptions.principal` are removed. Use `KavoContext.app` and declare `KavoAppContext`'s shape via module augmentation. See ADR-0043.

### Refactoring

* replace KavoContext.principal with an app-defined KavoContext.app ([#333](https://github.com/kavo-labs/kavo/issues/333)) ([aa73662](https://github.com/kavo-labs/kavo/commit/aa73662daf7b62832c3f4d4373d8c86a70949516))

## [0.15.5](https://github.com/kavo-labs/kavo/compare/v0.15.4...v0.15.5) (2026-08-30)


### Features

* **example:** add structured-JSON `vitals` column to Dog entity ([#324](https://github.com/kavo-labs/kavo/issues/324)) ([89bf64c](https://github.com/kavo-labs/kavo/commit/89bf64c8772a573bd44986023a1e9a1e4b594673))
* **nest:** add <Entity>Filter/<Entity>Query component schemas ([#318](https://github.com/kavo-labs/kavo/issues/318)) ([29fd08a](https://github.com/kavo-labs/kavo/commit/29fd08a4d543623e488fa7796ca63ad9a2bf4993)), closes [#314](https://github.com/kavo-labs/kavo/issues/314)
* **nest:** add <Entity>Pagination/Include/Sort query-param component schemas ([#317](https://github.com/kavo-labs/kavo/issues/317)) ([0347203](https://github.com/kavo-labs/kavo/commit/034720383fa9fbcbaebccfe23b9645f31d524bb4)), closes [#313](https://github.com/kavo-labs/kavo/issues/313)
* **nest:** derive Swagger schema `required` from column nullability ([#322](https://github.com/kavo-labs/kavo/issues/322)) ([74f5fdc](https://github.com/kavo-labs/kavo/commit/74f5fdca71138651b9b35f10149ae59285e1224c))
* **nest:** wire registerKavoSchemas into the nest-typeorm example ([#315](https://github.com/kavo-labs/kavo/issues/315)) ([a560e4e](https://github.com/kavo-labs/kavo/commit/a560e4e69ad4adb70550d341e1314f5871e8d09e))


### Bug Fixes

* **nest:** shape <Entity>Pagination schema to the resolved pagination strategy ([#320](https://github.com/kavo-labs/kavo/issues/320)) ([a8f0e36](https://github.com/kavo-labs/kavo/commit/a8f0e36a069a3fe07ecae9fd42522a60521d08a1)), closes [#319](https://github.com/kavo-labs/kavo/issues/319)

## [0.15.4](https://github.com/kavo-labs/kavo/compare/v0.15.3...v0.15.4) (2026-08-29)


### Features

* **nest:** register generated DTO schemas as named components/schemas ([#310](https://github.com/kavo-labs/kavo/issues/310)) ([ff674b5](https://github.com/kavo-labs/kavo/commit/ff674b5d9467896a32f9f2fffcd54414f1111a0d))

## [0.15.3](https://github.com/kavo-labs/kavo/compare/v0.15.2...v0.15.3) (2026-08-29)


### CI

* let release-please own the GitHub Release, drop it from publish.yml ([#308](https://github.com/kavo-labs/kavo/issues/308)) ([ae014fb](https://github.com/kavo-labs/kavo/commit/ae014fbe209ce0b99e99cd1d55466f0f21ac09b5))

## [0.15.2](https://github.com/kavo-labs/kavo/compare/v0.15.1...v0.15.2) (2026-08-29)


### Bug Fixes

* **nest:** include computed fields in the synthesized Swagger response schema ([#306](https://github.com/kavo-labs/kavo/issues/306)) ([d5095c0](https://github.com/kavo-labs/kavo/commit/d5095c0bdf513c146ce9f18e82f6adf14e0d894d))


### CI

* pass --repo to the publish.yml hand-off ([0d41ea0](https://github.com/kavo-labs/kavo/commit/0d41ea0532d93682f90887a9c2ea28402bdbc517))

## [0.15.1](https://github.com/kavo-labs/kavo/compare/v0.15.0...v0.15.1) (2026-08-29)

### Documentation

- **adr:** clarify the grouped release PR title is vX.Y.Z, not ${branch} ([9e0d540](https://github.com/kavo-labs/kavo/commit/9e0d5401d3516ff39fd0c9bf1f8dcb60c104f156))

### CI

- add a workflow_dispatch hatch to publish.yml ([527a7e2](https://github.com/kavo-labs/kavo/commit/527a7e2f7125c9bf145cfe6a687f10ac7445b7bf))
- auto-cut releases via a schedule tick, no PAT or GitHub App ([7f6f34f](https://github.com/kavo-labs/kavo/commit/7f6f34f0d3415dea239975d628aa12d4bcb2fbdc))
- drop package-name so the release PR component round-trips ([76c8bc1](https://github.com/kavo-labs/kavo/commit/76c8bc1a398033420f593eb3d61d5b430e251c7b))
- keep ${component} in the release PR title pattern so releases cut ([eda67f0](https://github.com/kavo-labs/kavo/commit/eda67f014ecf3f7a7bdee30890baec9431e74712))
- put the package name in the release PR title so releases cut ([077eb6a](https://github.com/kavo-labs/kavo/commit/077eb6ab4c55425fb9e21f74fb12b941e2fa4760))
- run release-please with a GitHub App token so releases auto-cut ([b7aec72](https://github.com/kavo-labs/kavo/commit/b7aec7236b510b971fa92bbc585a4cfd87ce0b2f))
- set package-name "" so release-please actually cuts the tag ([5791697](https://github.com/kavo-labs/kavo/commit/5791697d4ec5a14037f85f688b5c2d00c02f4c0c))

## [0.15.0](https://github.com/kavo-labs/kavo/compare/v0.14.7...v0.15.0) (2026-08-29)

### ⚠ BREAKING CHANGES

- **core:** `query.search.enabled` is removed. Set `query.search` to an object (`{}` for the defaults) to turn search on, or `false` to disable it.

### Features

- **core:** reshape query.search to SearchSettings | false ([6b91896](https://github.com/kavo-labs/kavo/commit/6b918968385e4c0f5e8483e57dce91846d14cae6))

### Documentation

- document query.search as an object-or-false setting ([7c46be7](https://github.com/kavo-labs/kavo/commit/7c46be7fa70b0db92e4a201cb334a6d2c11d99cd))

### CI

- cut releases without a PAT and credit release-please[bot] ([#300](https://github.com/kavo-labs/kavo/issues/300)) ([1970608](https://github.com/kavo-labs/kavo/commit/19706082201f6c420888ebf699f2ed015b12377a))
- cut the release without a PAT when the release PR merges ([#299](https://github.com/kavo-labs/kavo/issues/299)) ([071202e](https://github.com/kavo-labs/kavo/commit/071202ee9b8de977203e56d927be3a070441217f))
- name the grouped release PR with the version ([3b733c2](https://github.com/kavo-labs/kavo/commit/3b733c2b9ea58330ba61cd71b6107d77c12ea5b0))

## [0.14.7](https://github.com/kavo-labs/kavo/compare/v0.14.6...v0.14.7) (2026-08-29)

### Features

- **nest:** add per-entity Swagger tags and x-kavo-* vendor extensions to generated routes ([#295](https://github.com/kavo-labs/kavo/issues/295)) ([e9fc015](https://github.com/kavo-labs/kavo/commit/e9fc015a2a728b62fd8523300eefc63635fe9533))
- **nest:** add x-kavo-cardinality swagger extension ([4e92be0](https://github.com/kavo-labs/kavo/commit/4e92be01b4aa66ca28c0e512320acdcd10a181ca))

### Tests

- **nest-typeorm:** add per-entity e2e suites for every /cats-and-siblings route ([9785279](https://github.com/kavo-labs/kavo/commit/97852795405139e73dcadded0fe816a1a467c091))

### CI

- cut releases with release-please ([#296](https://github.com/kavo-labs/kavo/issues/296)) ([362b43a](https://github.com/kavo-labs/kavo/commit/362b43aa282b72a66a02af1b7d4ec0f1e14b7823))
- version the release-please PR title ([#298](https://github.com/kavo-labs/kavo/issues/298)) ([abfa5fd](https://github.com/kavo-labs/kavo/commit/abfa5fdcedfc317d2807e4f3ae8f3777e6cd30eb))

## [0.14.6](https://github.com/kavo-labs/kavo/compare/v0.14.5...v0.14.6) (2026-08-27)


### Bug Fixes

- **core:** reject bare scalar id for single-key relation association ([#293](https://github.com/kavo-labs/kavo/issues/293)) ([bcf9263](https://github.com/kavo-labs/kavo/commit/bcf9263))


### CI

- run autoformat workflow on push to main too ([#292](https://github.com/kavo-labs/kavo/issues/292)) ([8a37643](https://github.com/kavo-labs/kavo/commit/8a37643))

## [0.14.5](https://github.com/kavo-labs/kavo/compare/v0.14.4...v0.14.5) (2026-08-24)


### Bug Fixes

- **typeorm, prisma, mongoose, mikroorm:** treat undefined-valued patch keys as absent ([1d2a026](https://github.com/kavo-labs/kavo/commit/1d2a026))

## [0.14.4](https://github.com/kavo-labs/kavo/compare/v0.14.3...v0.14.4) (2026-08-24)


### Features

- **core:** add PatchNoChangesException ([696dcf2](https://github.com/kavo-labs/kavo/commit/696dcf2))

## [0.14.3](https://github.com/kavo-labs/kavo/compare/v0.14.2...v0.14.3) (2026-08-24)


### Bug Fixes

- **nest:** relax patchOne's entity-fallback DTO to optional fields ([f11f4fa](https://github.com/kavo-labs/kavo/commit/f11f4fa))

## [0.14.2](https://github.com/kavo-labs/kavo/compare/v0.14.1...v0.14.2) (2026-08-24)


### Bug Fixes

- **nest:** fall back an unregistered write DTO to a validated entity class ([900f41d](https://github.com/kavo-labs/kavo/commit/900f41d))

## [0.14.1](https://github.com/kavo-labs/kavo/compare/v0.14.0...v0.14.1) (2026-08-24)


### Bug Fixes

- **nest:** validate dto.create/update/patch on generated routes, not just @Override()'d ones ([c0ff232](https://github.com/kavo-labs/kavo/commit/c0ff232))


### Tests

- **typeorm:** add N+1 query-count regression guard; document test coverage roadmap ([fd93dd9](https://github.com/kavo-labs/kavo/commit/fd93dd9))
- **examples:** add concurrent-write race coverage over real HTTP + SQLite ([61a9dba](https://github.com/kavo-labs/kavo/commit/61a9dba))
- **examples:** add attacker-controlled-input security suites across all three example apps ([8af639b](https://github.com/kavo-labs/kavo/commit/8af639b))

## [0.14.0](https://github.com/kavo-labs/kavo/compare/v0.13.0...v0.14.0) (2026-08-24)


### Bug Fixes

- **typeorm:** map invalid-uuid driver errors to a 400, not KAVO_PERSISTENCE_FAILED ([e493638](https://github.com/kavo-labs/kavo/commit/e493638))


### Documentation

- **adr:** extend composite primary key scope to @kavo/prisma ([#270](https://github.com/kavo-labs/kavo/issues/270)) ([75e6f5d](https://github.com/kavo-labs/kavo/commit/75e6f5d))


### CI

- add Dependabot config for npm and github-actions updates ([#272](https://github.com/kavo-labs/kavo/issues/272)) ([6ccbfe4](https://github.com/kavo-labs/kavo/commit/6ccbfe4))
- add autoformat bot to push formatting fixes on PRs ([#271](https://github.com/kavo-labs/kavo/issues/271)) ([df48a74](https://github.com/kavo-labs/kavo/commit/df48a74))

## [0.13.0](https://github.com/kavo-labs/kavo/compare/v0.12.0...v0.13.0) (2026-08-22)


### Features

- **core:** add creatable/updatable allowlists to constrain writable fields ([ab70bb7](https://github.com/kavo-labs/kavo/commit/ab70bb7))
- **core, typeorm:** support composite primary keys ([96e581d](https://github.com/kavo-labs/kavo/commit/96e581d))
- **nest:** fall back to synthesized Swagger schemas from creatable/updatable/selectable ([20e172c](https://github.com/kavo-labs/kavo/commit/20e172c))

## [0.12.0](https://github.com/kavo-labs/kavo/compare/v0.11.0...v0.12.0) (2026-08-21)


### ⚠ BREAKING CHANGES

- **core:** declared `operations` config is now an explicit whitelist — an operation absent from the map is disabled.

### Features

- **core:** make declared operations config an explicit whitelist ([2f73384](https://github.com/kavo-labs/kavo/commit/2f73384))
- exclude id and soft-delete marker from default writable projection ([#256](https://github.com/kavo-labs/kavo/issues/256)) ([8aa8d65](https://github.com/kavo-labs/kavo/commit/8aa8d65))


### Bug Fixes

- remove redundant realtime.enabled — `realtime: false` already means disabled ([#254](https://github.com/kavo-labs/kavo/issues/254)) ([6c401a9](https://github.com/kavo-labs/kavo/commit/6c401a9))


### Refactoring

- **core:** simplify cache.etag to a plain boolean ([b34be7e](https://github.com/kavo-labs/kavo/commit/b34be7e))

## [0.11.0](https://github.com/kavo-labs/kavo/compare/v0.10.0...v0.11.0) (2026-08-20)


### Features

- **core:** add entity- and global-scope policy defaults ([c6b16ec](https://github.com/kavo-labs/kavo/commit/c6b16ec))


### Refactoring

- **core:** policy collapses to a single predicate function ([#252](https://github.com/kavo-labs/kavo/issues/252)) ([abddc25](https://github.com/kavo-labs/kavo/commit/abddc25))

## [0.10.0](https://github.com/kavo-labs/kavo/compare/v0.9.0...v0.10.0) (2026-08-20)


### ⚠ BREAKING CHANGES

- **core:** new `search[query]` / `search[mode]` / `search[fields]` query grammar replaces the previous search params.
- **core:** `include=` permission moves from a standalone option into `allowlists.includable`.

### Features

- **core:** add a policy authorization DSL and engine enforcement stage ([49e976e](https://github.com/kavo-labs/kavo/commit/49e976e))
- **core:** add filtered() policy node ([d42e597](https://github.com/kavo-labs/kavo/commit/d42e597))
- **core:** add authorization.required default-deny switch ([fe198e8](https://github.com/kavo-labs/kavo/commit/fe198e8))
- **core:** TTL result cache for findOne/findMany ([#233](https://github.com/kavo-labs/kavo/issues/233)) ([43f6af7](https://github.com/kavo-labs/kavo/commit/43f6af7))
- **core:** add search[query]/search[mode]/search[fields] query grammar ([408dfac](https://github.com/kavo-labs/kavo/commit/408dfac))
- **core:** move include= permission into allowlists.includable ([479d762](https://github.com/kavo-labs/kavo/commit/479d762))
- **nest:** add getResource/getOperation route identity helpers ([#238](https://github.com/kavo-labs/kavo/issues/238)) ([92e3e28](https://github.com/kavo-labs/kavo/commit/92e3e28))
- **core, nest, examples:** add a 'none' pagination strategy to opt a resource out entirely ([#225](https://github.com/kavo-labs/kavo/issues/225)) ([79c2d04](https://github.com/kavo-labs/kavo/commit/79c2d04))
- **core, nest, typeorm:** array-relation mutation — replace and jsonPatch strategies (ADR-0029) ([fa43998](https://github.com/kavo-labs/kavo/commit/fa43998), [7618c4e](https://github.com/kavo-labs/kavo/commit/7618c4e))
- **core, nest:** make arrayMutation.strategy a per-relation choice, stop defaulting it to "replace" ([#222](https://github.com/kavo-labs/kavo/issues/222)) ([f26c6cd](https://github.com/kavo-labs/kavo/commit/f26c6cd))
- **examples/nest-typeorm:** add a class-validator validation layer ([#228](https://github.com/kavo-labs/kavo/issues/228)) ([e378ec1](https://github.com/kavo-labs/kavo/commit/e378ec1))


### Bug Fixes

- **core:** name both causes in the cursor advance guard, and rule out the sqlite date sort key ([3a7c546](https://github.com/kavo-labs/kavo/commit/3a7c546))
- **nest:** omit the Swagger include query param when nothing is includable ([c951a8b](https://github.com/kavo-labs/kavo/commit/c951a8b))
- **nest:** defer conditional-request Swagger docs until the global caching.etag scope resolves ([7845880](https://github.com/kavo-labs/kavo/commit/7845880))


### Refactoring

- **core:** when() policy predicate takes a single object argument; require PolicyNode, drop array shorthand ([4379c97](https://github.com/kavo-labs/kavo/commit/4379c97))
- **core:** remove EntityConfig.policy, require operations.<id>.policy ([ce222e5](https://github.com/kavo-labs/kavo/commit/ce222e5))
- **core:** compute the result-cache key once per request ([651d67a](https://github.com/kavo-labs/kavo/commit/651d67a))


### Documentation

- restructure and simplify the docs site; IA reorg, llms.txt, and a policy authorization reference ([07a4e2d](https://github.com/kavo-labs/kavo/commit/07a4e2d))
- add Contributor Covenant code of conduct ([#226](https://github.com/kavo-labs/kavo/issues/226)) ([fcc5dc2](https://github.com/kavo-labs/kavo/commit/fcc5dc2))

## [0.9.0](https://github.com/kavo-labs/kavo/compare/v0.8.0...v0.9.0) (2026-08-10)


### ⚠ BREAKING CHANGES

- **core:** `allowlists.selectable` now narrows the response projection, not just the `select=` param.

### Features

- **core:** allowlists.selectable narrows the response projection ([#188](https://github.com/kavo-labs/kavo/issues/188)) ([f39ef67](https://github.com/kavo-labs/kavo/commit/f39ef67))


### Bug Fixes

- **core:** refuse a custom operation result the entity projection empties ([#190](https://github.com/kavo-labs/kavo/issues/190)) ([17260e4](https://github.com/kavo-labs/kavo/commit/17260e4))
- **nest:** give an @Override'd route the ETag a generated one carries ([#189](https://github.com/kavo-labs/kavo/issues/189)) ([9dfc8b8](https://github.com/kavo-labs/kavo/commit/9dfc8b8))

## [0.8.0](https://github.com/kavo-labs/kavo/compare/v0.7.2...v0.8.0) (2026-08-10)


### ⚠ BREAKING CHANGES

- **core:** a handler now receives its entity's repository on the request context.
- **core, nest:** `EntityConfig.operations` may declare a custom operation id.

### Features

- **core:** give a handler its entity's repository on the request context ([#172](https://github.com/kavo-labs/kavo/issues/172)) ([14ca6ad](https://github.com/kavo-labs/kavo/commit/14ca6ad))
- **core, nest:** let EntityConfig.operations declare a custom operation id ([#151](https://github.com/kavo-labs/kavo/issues/151)) ([38c0f14](https://github.com/kavo-labs/kavo/commit/38c0f14))
- **core:** add a transport-agnostic realtime event seam ([#157](https://github.com/kavo-labs/kavo/issues/157)) ([a208ce6](https://github.com/kavo-labs/kavo/commit/a208ce6))
- **realtime:** add @kavo/sse — the first RealtimeTransport implementation ([a04ab6f](https://github.com/kavo-labs/kavo/commit/a04ab6f))
- **realtime:** add collection-level and filtered subscriptions ([13fb609](https://github.com/kavo-labs/kavo/commit/13fb609))
- **nest:** add realtimeTransports pass-through + wire @kavo/sse into the nest-typeorm example ([94331be](https://github.com/kavo-labs/kavo/commit/94331be))


### Refactoring

- **sse:** rename createSseTransport to createTransport ([736c1d4](https://github.com/kavo-labs/kavo/commit/736c1d4))


### Documentation

- add a realtime section to the homepage and animate a request/SSE flow diagram ([#167](https://github.com/kavo-labs/kavo/issues/167)) ([88af7d8](https://github.com/kavo-labs/kavo/commit/88af7d8))

## [0.7.2](https://github.com/kavo-labs/kavo/compare/v0.7.1...v0.7.2) (2026-08-07)


### Bug Fixes

- **nest:** resolve KavoContext.principal from the request on generated routes ([#147](https://github.com/kavo-labs/kavo/issues/147)) ([9edaa8e](https://github.com/kavo-labs/kavo/commit/9edaa8e))


### Tests

- close the measured coverage gaps and gate coverage in CI ([#143](https://github.com/kavo-labs/kavo/issues/143)) ([a42f16e](https://github.com/kavo-labs/kavo/commit/a42f16e))

## [0.7.1](https://github.com/kavo-labs/kavo/compare/v0.6.0...v0.7.1) (2026-08-06)


### ⚠ BREAKING CHANGES

- **core, typeorm, prisma, mongoose, mikroorm:** cursor (keyset) pagination changes the pagination wire contract.
- **core:** the list envelope's `meta` is now populated from the findMany handler.

### Features

- **mikroorm:** add @kavo/mikroorm adapter with parity to @kavo/typeorm ([#104](https://github.com/kavo-labs/kavo/issues/104)) ([557a15f](https://github.com/kavo-labs/kavo/commit/557a15f))
- **mongoose:** add the @kavo/mongoose adapter package ([#65](https://github.com/kavo-labs/kavo/issues/65)) ([926746b](https://github.com/kavo-labs/kavo/commit/926746b))
- **mcp:** add @kavo/mcp protocol package exposing entities as MCP tools ([3e21a32](https://github.com/kavo-labs/kavo/commit/3e21a32))
- **core, typeorm, prisma, mongoose, mikroorm:** cursor (keyset) pagination ([#129](https://github.com/kavo-labs/kavo/issues/129)) ([8709b6d](https://github.com/kavo-labs/kavo/commit/8709b6d))
- **core:** add `since` (seek-by-timestamp) pagination strategy ([b9a9eab](https://github.com/kavo-labs/kavo/commit/b9a9eab))
- **core, nest:** ETag response caching and If-Match preconditions ([#128](https://github.com/kavo-labs/kavo/issues/128)) ([9e4a551](https://github.com/kavo-labs/kavo/commit/9e4a551))
- **core:** add computed/virtual fields to entity responses ([#127](https://github.com/kavo-labs/kavo/issues/127)) ([c67138d](https://github.com/kavo-labs/kavo/commit/c67138d))
- **core:** populate the list envelope's meta from the findMany handler ([#126](https://github.com/kavo-labs/kavo/issues/126)) ([bf77f34](https://github.com/kavo-labs/kavo/commit/bf77f34))
- **core, nest:** allow per-operation DTO overrides (input/output/query) ([ff8ea46](https://github.com/kavo-labs/kavo/commit/ff8ea46))
- **core, nest:** error-message quality pass ([#123](https://github.com/kavo-labs/kavo/issues/123)) ([0755065](https://github.com/kavo-labs/kavo/commit/0755065))
- **core:** add onlyDeleted query param to filter reads to only soft-deleted records ([a00a68d](https://github.com/kavo-labs/kavo/commit/a00a68d))
- **core:** add configurable default sort order to getMany/list queries ([b2debff](https://github.com/kavo-labs/kavo/commit/b2debff))
- **nest-typeorm:** add CockroachDB flavour to the example app ([#107](https://github.com/kavo-labs/kavo/issues/107)) ([fa0c5b6](https://github.com/kavo-labs/kavo/commit/fa0c5b6))


### Bug Fixes

- **core, nest:** apply application/problem+json to every error, not just KavoException ([2b57101](https://github.com/kavo-labs/kavo/commit/2b57101))
- **core, typeorm, prisma, mongoose, mikroorm:** five query-grammar correctness bugs ([#117](https://github.com/kavo-labs/kavo/issues/117)) ([6c9d2b2](https://github.com/kavo-labs/kavo/commit/6c9d2b2))
- **core:** stop a __proto__ bracket segment polluting Object.prototype ([#112](https://github.com/kavo-labs/kavo/issues/112)) ([9a96a9c](https://github.com/kavo-labs/kavo/commit/9a96a9c))


### Refactoring

- **mcp:** rename tool ids to dotted <entity>.<op> form ([91501f4](https://github.com/kavo-labs/kavo/commit/91501f4))
- **orms:** rename createTypeOrmInfrastructure/createPrismaInfrastructure to createInfrastructure ([c818696](https://github.com/kavo-labs/kavo/commit/c818696))


### Documentation

- getting started + integrations guide, demote architecture/ADR docs ([5437eb4](https://github.com/kavo-labs/kavo/commit/5437eb4))
- document the full filter/query grammar in using-the-api ([15e35f4](https://github.com/kavo-labs/kavo/commit/15e35f4))
- add CONTRIBUTING.md covering setup, the gate, and PR invariants ([#82](https://github.com/kavo-labs/kavo/issues/82)) ([b026a9c](https://github.com/kavo-labs/kavo/commit/b026a9c))


### CI

- verify packed tarballs are installable before publishing ([#99](https://github.com/kavo-labs/kavo/issues/99)) ([10b59e6](https://github.com/kavo-labs/kavo/commit/10b59e6))
- enforce ADR-0004 lockstep versions before publishing ([#96](https://github.com/kavo-labs/kavo/issues/96)) ([818a7ef](https://github.com/kavo-labs/kavo/commit/818a7ef))
- build the docs site in CI so docs breakage gates the PR ([#95](https://github.com/kavo-labs/kavo/issues/95)) ([7914ff5](https://github.com/kavo-labs/kavo/commit/7914ff5))

## [0.6.0](https://github.com/kavo-labs/kavo/compare/v0.4.0...v0.6.0) (2026-08-01)


### ⚠ BREAKING CHANGES

- the `@Crud` decorator and its whole identifier family are renamed to `Kavo` / `@Kavo`.

### Features

- **prisma:** add @kavo/prisma adapter package ([92622a0](https://github.com/kavo-labs/kavo/commit/92622a0))
- **docs:** redesign the homepage with an animated hero theme ([a70d611](https://github.com/kavo-labs/kavo/commit/a70d611))


### Bug Fixes

- **prisma:** close review findings from PR [#53](https://github.com/kavo-labs/kavo/issues/53) ([56882d5](https://github.com/kavo-labs/kavo/commit/56882d5))
- **docs:** correct the vitepress base path for the custom domain ([fe1138a](https://github.com/kavo-labs/kavo/commit/fe1138a))


### Refactoring

- **core, nest, graphql:** rename the Crud identifier family to Kavo ([6e3e64c](https://github.com/kavo-labs/kavo/commit/6e3e64c))


### Documentation

- document the Prisma adapter ([13fcb7e](https://github.com/kavo-labs/kavo/commit/13fcb7e))

## [0.4.0](https://github.com/kavo-labs/kavo/compare/v0.3.0...v0.4.0) (2026-07-31)


### Features

- **skills:** package the developer skills as a Claude Code plugin ([ae365c2](https://github.com/kavo-labs/kavo/commit/ae365c2))


### Documentation

- add a VitePress site over packages/docs ([be44ac3](https://github.com/kavo-labs/kavo/commit/be44ac3))
- add a swagger skill and quick-start step ([24bb527](https://github.com/kavo-labs/kavo/commit/24bb527))


### Tests

- **nest:** cover GraphQL list query pagination and filter/sort over HTTP ([bcddc53](https://github.com/kavo-labs/kavo/commit/bcddc53))


### CI

- deploy the docs site to GitHub Pages ([8a2d6d8](https://github.com/kavo-labs/kavo/commit/8a2d6d8))

## [0.3.0](https://github.com/kavo-labs/kavo/compare/v0.2.0...v0.3.0) (2026-07-30)


### Features

- **graphql:** add @kavo/graphql — host-agnostic GraphQL schema binding ([00707ed](https://github.com/kavo-labs/kavo/commit/00707ed))
- **nest:** GraphQL binding integration — discovery, base controller, zero-config route ([638f5a5](https://github.com/kavo-labs/kavo/commit/638f5a5))
- **core:** support the { exclude } shape in query allowlists ([e996c23](https://github.com/kavo-labs/kavo/commit/e996c23))


### Bug Fixes

- **nest:** lazy-load @kavo/graphql so it stays a truly optional peer ([0af8d40](https://github.com/kavo-labs/kavo/commit/0af8d40))


### Documentation

- record ADR-0016 and document the GraphQL binding ([e1a1d6c](https://github.com/kavo-labs/kavo/commit/e1a1d6c))
- add developer-facing Kavo usage skills ([98c523c](https://github.com/kavo-labs/kavo/commit/98c523c))

## [0.2.0](https://github.com/kavo-labs/kavo/compare/v0.1.1...v0.2.0) (2026-07-30)


### ⚠ BREAKING CHANGES

- **core:** `customOperations` is removed from `EntityConfig`.

### Features

- **core:** add global operations defaults ([#39](https://github.com/kavo-labs/kavo/issues/39)) ([e7b1e81](https://github.com/kavo-labs/kavo/commit/e7b1e81))
- **nest:** auto-discover @Crud controllers, no forFeature required ([3d495cc](https://github.com/kavo-labs/kavo/commit/3d495cc))
- **nest:** support controller-method overrides via @Override ([3798cc3](https://github.com/kavo-labs/kavo/commit/3798cc3))
- **nest:** auto-wire WireQuery for @Override'd read operations ([bfc0f2c](https://github.com/kavo-labs/kavo/commit/bfc0f2c))
- **examples:** add a Postgres example alongside the SQLite reference app ([7c9bf49](https://github.com/kavo-labs/kavo/commit/7c9bf49))


### Bug Fixes

- **typeorm:** use softRemove/recover for soft-delete lifecycle hooks ([1b47add](https://github.com/kavo-labs/kavo/commit/1b47add))
- **workflows:** make npm publish steps idempotent on retry ([0c05e0a](https://github.com/kavo-labs/kavo/commit/0c05e0a))


### Performance

- **typeorm:** drop patch/update's redundant preload SELECT ([9fac725](https://github.com/kavo-labs/kavo/commit/9fac725))


### Refactoring

- **core:** remove customOperations from EntityConfig ([0ecd815](https://github.com/kavo-labs/kavo/commit/0ecd815))


### Documentation

- document the eager-loading pattern for detail views ([#35](https://github.com/kavo-labs/kavo/issues/35)) ([e67e2dd](https://github.com/kavo-labs/kavo/commit/e67e2dd))
- sync ADR-0012, the NestJS integration doc, and CLAUDE.md with auto-discovery ([5fcf59d](https://github.com/kavo-labs/kavo/commit/5fcf59d))


### CI

- create a GitHub Release alongside every npm publish ([#20](https://github.com/kavo-labs/kavo/issues/20)) ([ceb5200](https://github.com/kavo-labs/kavo/commit/ceb5200))

## [0.1.1](https://github.com/kavo-labs/kavo/compare/v0.1.0...v0.1.1) (2026-07-26)


### Documentation

- **readme:** add npm install instructions ([2bfc2f6](https://github.com/kavo-labs/kavo/commit/2bfc2f6))

## 0.1.0 (2026-07-26)


### Features

- **core:** add core CRUD contracts, config, query, and persistence layer ([4f8477f](https://github.com/kavo-labs/kavo/commit/4f8477f))
- **core:** implement the CRUD engine runtime ([55d8c3b](https://github.com/kavo-labs/kavo/commit/55d8c3b))
- **core:** infer DTO and query input types without generics, and gate tests with tsc ([ea3b187](https://github.com/kavo-labs/kavo/commit/ea3b187))
- **core:** resolve relation includes into a validated tree ([1cf2202](https://github.com/kavo-labs/kavo/commit/1cf2202))
- **core:** resolve the delete strategy and bind restore/purge ([25c8339](https://github.com/kavo-labs/kavo/commit/25c8339))
- **typeorm:** implement the TypeORM repository adapter ([2f17337](https://github.com/kavo-labs/kavo/commit/2f17337))
- **typeorm:** implement soft delete, restore, and purge ([34c3baa](https://github.com/kavo-labs/kavo/commit/34c3baa))
- **typeorm:** load includes by join and batch ([d280f04](https://github.com/kavo-labs/kavo/commit/d280f04))
- **nest:** implement the @Crud decorator and CrudoModule ([ea5a527](https://github.com/kavo-labs/kavo/commit/ea5a527))
- **nest:** add Swagger schema hints for enum and oneOf fields ([fac208a](https://github.com/kavo-labs/kavo/commit/fac208a))
- **examples:** add a Milestone B checkpoint app with an e2e suite ([1b50ec2](https://github.com/kavo-labs/kavo/commit/1b50ec2))


### Bug Fixes

- **typeorm:** translate every filter operator or fail loudly ([31b91f5](https://github.com/kavo-labs/kavo/commit/31b91f5))
- **typeorm:** resolve relation targets to the entity class ([1e00483](https://github.com/kavo-labs/kavo/commit/1e00483))
- **nest:** document Swagger request/response schemas from the DTO shape ([e5187fe](https://github.com/kavo-labs/kavo/commit/e5187fe))


### Refactoring

- **core:** drop the optional bulk surface ([67468a1](https://github.com/kavo-labs/kavo/commit/67468a1))


### Documentation

- add architecture docs, ADRs, and a glossary ([cf5cb77](https://github.com/kavo-labs/kavo/commit/cf5cb77))
- document relations and includes (ADR-0014) ([284ee02](https://github.com/kavo-labs/kavo/commit/284ee02))
- document soft delete (ADR-0013) ([cde52c6](https://github.com/kavo-labs/kavo/commit/cde52c6))
