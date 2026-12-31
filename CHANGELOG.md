# Changelog

## [0.76.0](https://github.com/oore-ci/oore-client-js/compare/v0.75.0...v0.76.0) (2026-12-31)


### ⚠ BREAKING CHANGES

* **schema:** drop config_path_explicit from pipelines ([#188](https://github.com/oore-ci/oore-client-js/issues/188))

### Features

* add installed devices per version ([#189](https://github.com/oore-ci/oore-client-js/issues/189)) ([84ac03b](https://github.com/oore-ci/oore-client-js/commit/84ac03bb301bbd58ec0e24878e4b02fa02dd9e87))
* **schema:** drop config_path_explicit from pipelines ([#188](https://github.com/oore-ci/oore-client-js/issues/188)) ([8058ce7](https://github.com/oore-ci/oore-client-js/commit/8058ce7bc41a3b760c572b58db3e3d2c79ecf20b))
* **schema:** what a token may do, and the ability a refusal names ([b035db6](https://github.com/oore-ci/oore-client-js/commit/b035db6fc47918046b51a5a94bd876beade9c1bb))

## [0.75.0](https://github.com/oore-ci/oore-client-js/compare/v0.74.0...v0.75.0) (2026-12-29)


### Features

* **schema:** app framework and first builds in app detection ([#185](https://github.com/oore-ci/oore-client-js/issues/185)) ([e3be603](https://github.com/oore-ci/oore-client-js/commit/e3be6030b645d50dfeec648831c456771b8e8510))

## [0.74.0](https://github.com/oore-ci/oore-client-js/compare/v0.73.0...v0.74.0) (2026-12-29)


### Features

* **schema:** non-fatal errors from Crashlytics ([#182](https://github.com/oore-ci/oore-client-js/issues/182)) ([8f44dc2](https://github.com/oore-ci/oore-client-js/commit/8f44dc236c1d2e30af2cdd62832748ba6247b54a))

## [0.73.0](https://github.com/oore-ci/oore-client-js/compare/v0.72.0...v0.73.0) (2026-12-29)


### Features

* **schema:** crashes from Crashlytics and their AI explanations ([#180](https://github.com/oore-ci/oore-client-js/issues/180)) ([d470214](https://github.com/oore-ci/oore-client-js/commit/d470214501ea58616f429e7453d8473dac609131))

## [0.72.0](https://github.com/oore-ci/oore-client-js/compare/v0.71.0...v0.72.0) (2026-12-29)


### Features

* **schema:** crash-free rates and top crashes from Crashlytics ([#178](https://github.com/oore-ci/oore-client-js/issues/178)) ([5019522](https://github.com/oore-ci/oore-client-js/commit/50195229f75807a4c46a5ef2893efb41efe55411))

## [0.71.0](https://github.com/oore-ci/oore-client-js/compare/v0.70.0...v0.71.0) (2026-12-28)


### Features

* ChatGPT plan as an AI provider ([#176](https://github.com/oore-ci/oore-client-js/issues/176)) ([d8de7d3](https://github.com/oore-ci/oore-client-js/commit/d8de7d340ba9e250635f53dc821d9bc45eb0c719))

## [0.70.0](https://github.com/oore-ci/oore-client-js/compare/v0.69.0...v0.70.0) (2026-12-28)


### Features

* send a build to a store, and runner join codes ([#174](https://github.com/oore-ci/oore-client-js/issues/174)) ([9206d80](https://github.com/oore-ci/oore-client-js/commit/9206d80dd954cdd594ee3468327851f5b45f9d29))

## [0.69.0](https://github.com/oore-ci/oore-client-js/compare/v0.68.0...v0.69.0) (2026-12-28)


### Features

* **schema:** store reads as live events, and Firebase reads next to the stores ([#172](https://github.com/oore-ci/oore-client-js/issues/172)) ([e61aedd](https://github.com/oore-ci/oore-client-js/commit/e61aedded729609e5ee44bc5b91eaf612fddb707))

## [0.68.0](https://github.com/oore-ci/oore-client-js/compare/v0.67.0...v0.68.0) (2026-12-28)


### Features

* **schema:** exact store accounts, live store reads and a list of Firebase apps ([#170](https://github.com/oore-ci/oore-client-js/issues/170)) ([95dba00](https://github.com/oore-ci/oore-client-js/commit/95dba00444217abc0bb601175bbbfee5124039c1))

## [0.67.0](https://github.com/oore-ci/oore-client-js/compare/v0.66.0...v0.67.0) (2026-12-25)


### Features

* **schema:** retry a step once per key, and default a token's role to its maker's ([#168](https://github.com/oore-ci/oore-client-js/issues/168)) ([b56bd10](https://github.com/oore-ci/oore-client-js/commit/b56bd1097c9f55839c82f8645c506597bcfa73d4))

## [0.66.0](https://github.com/oore-ci/oore-client-js/compare/v0.65.0...v0.66.0) (2026-12-25)


### Features

* **schema:** change, share, remove and delete any stored credential ([#166](https://github.com/oore-ci/oore-client-js/issues/166)) ([f786a74](https://github.com/oore-ci/oore-client-js/commit/f786a7421b8f9652ea86216bb9a23d0c820d248f))

## [0.65.0](https://github.com/oore-ci/oore-client-js/compare/v0.64.0...v0.65.0) (2026-12-25)


### Features

* **schema:** list stored credentials and let an app own App Store Connect keys ([#163](https://github.com/oore-ci/oore-client-js/issues/163)) ([5394102](https://github.com/oore-ci/oore-client-js/commit/53941022bd92e1cd7354a4f67d4c9c20f6c4be9a))

## [0.64.0](https://github.com/oore-ci/oore-client-js/compare/v0.63.0...v0.64.0) (2026-12-25)


### ⚠ BREAKING CHANGES

* **schema:** testPipelineGooglePlayCredentials is gone. Use testProjectGooglePlayConnection.

### Features

* **schema:** remove the pipeline signing and publishing settings operations ([#155](https://github.com/oore-ci/oore-client-js/issues/155)) ([9a11d34](https://github.com/oore-ci/oore-client-js/commit/9a11d343b7da74efb551001a54af4ec14b4f9071))

## [0.63.0](https://github.com/oore-ci/oore-client-js/compare/v0.62.0...v0.63.0) (2026-12-25)


### Features

* **schema:** add the plan of a pipeline at a ref ([#156](https://github.com/oore-ci/oore-client-js/issues/156)) ([5ed3054](https://github.com/oore-ci/oore-client-js/commit/5ed3054404a309de4c5601d460d01fe145458fb4))

## [0.62.0](https://github.com/oore-ci/oore-client-js/compare/v0.61.0...v0.62.0) (2026-12-25)


### Features

* **schema:** phased release status and policy ([#154](https://github.com/oore-ci/oore-client-js/issues/154)) ([785eeaf](https://github.com/oore-ci/oore-client-js/commit/785eeaf74f5fafa7e51f9f82008c7503a554e3bb))

## [0.61.0](https://github.com/oore-ci/oore-client-js/compare/v0.60.0...v0.61.0) (2026-12-25)


### Features

* **schema:** notification channel on environments ([#153](https://github.com/oore-ci/oore-client-js/issues/153)) ([830ae99](https://github.com/oore-ci/oore-client-js/commit/830ae990de8866ee4029b36f88e55ca803971f0f))

## [0.60.0](https://github.com/oore-ci/oore-client-js/compare/v0.59.0...v0.60.0) (2026-12-25)


### Features

* **schema:** add submission schedules and the release calendar ([#152](https://github.com/oore-ci/oore-client-js/issues/152)) ([6175faa](https://github.com/oore-ci/oore-client-js/commit/6175faaf25d16e3824ae41a5b2d0f114d90bd0c6))


### Bug Fixes

* **cli:** keep a saved token with the URL it was saved for ([#148](https://github.com/oore-ci/oore-client-js/issues/148)) ([35f41d3](https://github.com/oore-ci/oore-client-js/commit/35f41d3549e66080b9f5b97115f4012da50fcc24))
* fix six small client bugs from the code audit ([#150](https://github.com/oore-ci/oore-client-js/issues/150)) ([a06bc54](https://github.com/oore-ci/oore-client-js/commit/a06bc54d891d9228dcf03b0373c8e97820afccc6))

## [0.59.0](https://github.com/oore-ci/oore-client-js/compare/v0.58.0...v0.59.0) (2026-12-24)


### Features

* **schema:** Firebase connection, version use and TestFlight usage ([#145](https://github.com/oore-ci/oore-client-js/issues/145)) ([1fc3914](https://github.com/oore-ci/oore-client-js/commit/1fc39141afa2b359fd21434bf6a30133a8caf4d6))


### Bug Fixes

* **schema:** list Firebase with the app's stores ([#147](https://github.com/oore-ci/oore-client-js/issues/147)) ([86a0b5e](https://github.com/oore-ci/oore-client-js/commit/86a0b5e4ddf385c4ab961087c7213066be0cbbe0))

## [0.58.0](https://github.com/oore-ci/oore-client-js/compare/v0.57.0...v0.58.0) (2026-12-24)


### Features

* **schema:** app logos ([#143](https://github.com/oore-ci/oore-client-js/issues/143)) ([3a7b8b4](https://github.com/oore-ci/oore-client-js/commit/3a7b8b412db18c089b9ae5c1ca03c99efa4efe0a))

## [0.57.0](https://github.com/oore-ci/oore-client-js/compare/v0.56.0...v0.57.0) (2026-12-24)


### Features

* **schema:** vitals per version, expiring signing and a person's apps ([#141](https://github.com/oore-ci/oore-client-js/issues/141)) ([a01b642](https://github.com/oore-ci/oore-client-js/commit/a01b6426bad2b291a8ef45959b91aae1ed84b540))

## [0.56.0](https://github.com/oore-ci/oore-client-js/compare/v0.55.0...v0.56.0) (2026-12-23)


### Features

* add the read_admin token ability ([#140](https://github.com/oore-ci/oore-client-js/issues/140)) ([7134ee2](https://github.com/oore-ci/oore-client-js/commit/7134ee2ae7046434885bca87fcfe9e77c360db47))


### Bug Fixes

* **schema:** fetch tagged core contracts with legacy release fallback ([#138](https://github.com/oore-ci/oore-client-js/issues/138)) ([3fd7d6c](https://github.com/oore-ci/oore-client-js/commit/3fd7d6c864258f54061980b4cf01cc88a9f74ba7))

## [0.55.0](https://github.com/oore-ci/oore-client-js/compare/v0.54.0...v0.55.0) (2026-12-09)


### Features

* one module per API area for the generated operations ([#136](https://github.com/oore-ci/oore-client-js/issues/136)) ([69aff41](https://github.com/oore-ci/oore-client-js/commit/69aff41093b79b315c1b2b3110f7850f05ba1cc9))

## [0.54.0](https://github.com/oore-ci/oore-client-js/compare/v0.53.0...v0.54.0) (2026-12-09)


### Features

* Solid Query entrypoint with the same tagged keys ([#132](https://github.com/oore-ci/oore-client-js/issues/132)) ([1bdf043](https://github.com/oore-ci/oore-client-js/commit/1bdf043f9eeb0a26f33551ec5a75a678dc2806f3))

## [0.53.0](https://github.com/oore-ci/oore-client-js/compare/v0.52.0...v0.53.0) (2026-12-09)


### Features

* can_decide on a build's pending approval in the API spec ([#133](https://github.com/oore-ci/oore-client-js/issues/133)) ([7f2da5b](https://github.com/oore-ci/oore-client-js/commit/7f2da5bc501a1493a2d3d6f9c7db6381ee5284fd))

## [0.52.0](https://github.com/oore-ci/oore-client-js/compare/v0.51.0...v0.52.0) (2026-12-08)


### Features

* AI explanations of failed builds in the API spec ([#130](https://github.com/oore-ci/oore-client-js/issues/130)) ([052dbe9](https://github.com/oore-ci/oore-client-js/commit/052dbe9955c42a727f4f8c88566f624497dd690d))

## [0.51.0](https://github.com/oore-ci/oore-client-js/compare/v0.50.0...v0.51.0) (2026-12-08)


### Features

* device and per-step totals on build test results ([#128](https://github.com/oore-ci/oore-client-js/issues/128)) ([c6cfb1e](https://github.com/oore-ci/oore-client-js/commit/c6cfb1e51d748e3d8027b50969f1cb365d1a2a8d))

## [0.50.0](https://github.com/oore-ci/oore-client-js/compare/v0.49.0...v0.50.0) (2026-12-08)


### Features

* build retries on build detail (BuildRetryRef) ([#126](https://github.com/oore-ci/oore-client-js/issues/126)) ([3a19777](https://github.com/oore-ci/oore-client-js/commit/3a1977721eb5ee31236cb65233d23014ceedf521))

## [0.49.0](https://github.com/oore-ci/oore-client-js/compare/v0.48.0...v0.49.0) (2026-12-01)


### Features

* MCP OAuth consent in the API spec ([#124](https://github.com/oore-ci/oore-client-js/issues/124)) ([bc81b78](https://github.com/oore-ci/oore-client-js/commit/bc81b78673215675a3bf1a5f3337d2d471d691c7))

## [0.48.0](https://github.com/oore-ci/oore-client-js/compare/v0.47.0...v0.48.0) (2026-12-01)


### Features

* approval requests in the API spec ([#122](https://github.com/oore-ci/oore-client-js/issues/122)) ([1484a94](https://github.com/oore-ci/oore-client-js/commit/1484a945f39ec063a914e00d14fb1fe0a305723d))

## [0.47.0](https://github.com/oore-ci/oore-client-js/compare/v0.46.0...v0.47.0) (2026-12-01)


### Features

* device sign-in in the API spec ([#120](https://github.com/oore-ci/oore-client-js/issues/120)) ([dbca7df](https://github.com/oore-ci/oore-client-js/commit/dbca7df269ce9293bb688eceb6032d71a2f24b40))

## [0.46.0](https://github.com/oore-ci/oore-client-js/compare/v0.45.0...v0.46.0) (2026-12-01)


### Features

* head commit title on the changelog preview ([#119](https://github.com/oore-ci/oore-client-js/issues/119)) ([047dcf2](https://github.com/oore-ci/oore-client-js/commit/047dcf21cb186dcbf7f6317eb86f18389ee88b04))
* service accounts in the API spec (T5) ([#117](https://github.com/oore-ci/oore-client-js/issues/117)) ([dd53444](https://github.com/oore-ci/oore-client-js/commit/dd534440fe70d158952271f9794a5c51b40a4e8d))

## [0.45.0](https://github.com/oore-ci/oore-client-js/compare/v0.44.0...v0.45.0) (2026-11-16)


### Features

* agent loop helpers, error hints, oore-dev JSON output and the agent daemon API spec ([#115](https://github.com/oore-ci/oore-client-js/issues/115)) ([11d8061](https://github.com/oore-ci/oore-client-js/commit/11d80610e9ed3e6b5112ce87021d78857093e69f))

## [0.44.0](https://github.com/oore-ci/oore-client-js/compare/v0.43.0...v0.44.0) (2026-11-16)


### Features

* narrower API tokens and which token acted ([#113](https://github.com/oore-ci/oore-client-js/issues/113)) ([8f93283](https://github.com/oore-ci/oore-client-js/commit/8f93283d4ba468d1786e210bc901c9442665420a))

## [0.43.0](https://github.com/oore-ci/oore-client-js/compare/v0.42.0...v0.43.0) (2026-11-16)


### Features

* app store connections per app ([#111](https://github.com/oore-ci/oore-client-js/issues/111)) ([f206672](https://github.com/oore-ci/oore-client-js/commit/f20667226e4ef0a1a1cdf0b4a81aa34acc4c14b3))
* pipelines pick signing identities from the app's signing library ([#110](https://github.com/oore-ci/oore-client-js/issues/110)) ([962342e](https://github.com/oore-ci/oore-client-js/commit/962342e8246bbce76f0c7bbe4428ff202c982b78))

## [0.42.0](https://github.com/oore-ci/oore-client-js/compare/v0.41.0...v0.42.0) (2026-11-16)


### Features

* audit log search, kinds, record names and activity ([#108](https://github.com/oore-ci/oore-client-js/issues/108)) ([a7c8bd0](https://github.com/oore-ci/oore-client-js/commit/a7c8bd081215de7e705af5440fc23aeddea7e160))

## [0.41.0](https://github.com/oore-ci/oore-client-js/compare/v0.40.0...v0.41.0) (2026-11-15)


### Features

* release notes per app version ([#106](https://github.com/oore-ci/oore-client-js/issues/106)) ([1d84589](https://github.com/oore-ci/oore-client-js/commit/1d84589cf61683c0812868ffc6eb89b8da4ee76d))

## [0.40.0](https://github.com/oore-ci/oore-client-js/compare/v0.39.0...v0.40.0) (2026-11-15)


### Features

* App Store pre-flight for runners and promotion readiness ([#104](https://github.com/oore-ci/oore-client-js/issues/104)) ([7ea605b](https://github.com/oore-ci/oore-client-js/commit/7ea605b4e4c2cca9a618f2e7e4695d95dd9e92a3))

## [0.39.0](https://github.com/oore-ci/oore-client-js/compare/v0.38.0...v0.39.0) (2026-11-10)


### Features

* release rehearsals ([#102](https://github.com/oore-ci/oore-client-js/issues/102)) ([40a7e21](https://github.com/oore-ci/oore-client-js/commit/40a7e21f146499aadb32b2a3e3349108e64bc8d9))

## [0.38.0](https://github.com/oore-ci/oore-client-js/compare/v0.37.0...v0.38.0) (2026-11-10)


### Features

* release freezes, build trends, failure hints and store listing files ([#100](https://github.com/oore-ci/oore-client-js/issues/100)) ([80d8f37](https://github.com/oore-ci/oore-client-js/commit/80d8f37e39a37696604f8c8d867ee4b65f04a161))

## [0.37.0](https://github.com/oore-ci/oore-client-js/compare/v0.36.0...v0.37.0) (2026-11-10)


### Features

* tester groups, latest-build links, installs, device registration, web push, build keep ([#98](https://github.com/oore-ci/oore-client-js/issues/98)) ([55591eb](https://github.com/oore-ci/oore-client-js/commit/55591ebe839d2ddace5d15f40113822e71756159))

## [0.36.0](https://github.com/oore-ci/oore-client-js/compare/v0.35.0...v0.36.0) (2026-11-10)


### Features

* personal inbox, favorites, notification preferences, queue estimate, mine filter ([#96](https://github.com/oore-ci/oore-client-js/issues/96)) ([ad8733c](https://github.com/oore-ci/oore-client-js/commit/ad8733cd8421c35161f9cf75707ba041a39a49ba))

## [0.35.0](https://github.com/oore-ci/oore-client-js/compare/v0.34.0...v0.35.0) (2026-11-09)


### Features

* create a sample project ([#95](https://github.com/oore-ci/oore-client-js/issues/95)) ([99a0d3b](https://github.com/oore-ci/oore-client-js/commit/99a0d3b913650c771c152d4115707746203a040f))
* **schema:** runner build tool checks, app detection, setup progress ([#93](https://github.com/oore-ci/oore-client-js/issues/93)) ([09a78f0](https://github.com/oore-ci/oore-client-js/commit/09a78f0a4489c0c036927778ca014efd4cc85ffd))

## [0.34.0](https://github.com/oore-ci/oore-client-js/compare/v0.33.0...v0.34.0) (2026-11-09)


### Features

* **schema:** build store notes, workflow TestFlight groups, Slack release threads, typical review time ([#91](https://github.com/oore-ci/oore-client-js/issues/91)) ([26dfcd6](https://github.com/oore-ci/oore-client-js/commit/26dfcd6770b7b5baeb0d8603b3be54dabc73a790))

## [0.33.0](https://github.com/oore-ci/oore-client-js/compare/v0.32.0...v0.33.0) (2026-11-09)


### Features

* **schema:** build commit title, author, version and replacing build ([#89](https://github.com/oore-ci/oore-client-js/issues/89)) ([bf125e5](https://github.com/oore-ci/oore-client-js/commit/bf125e5ca8e778f9ea7bb1853129832cbc39d732))

## [0.32.0](https://github.com/oore-ci/oore-client-js/compare/v0.31.0...v0.32.0) (2026-11-08)


### Features

* **schema:** release lifecycle, store actions, readiness and store sync ([#87](https://github.com/oore-ci/oore-client-js/issues/87)) ([8574a26](https://github.com/oore-ci/oore-client-js/commit/8574a26792d298f9e1844d02c392b7206bac7136))

## [0.31.0](https://github.com/oore-ci/oore-client-js/compare/v0.30.0...v0.31.0) (2026-10-27)


### Features

* **schema:** signing library, per-workflow settings, repository config files and pipeline health ([#85](https://github.com/oore-ci/oore-client-js/issues/85)) ([908d578](https://github.com/oore-ci/oore-client-js/commit/908d578113eecf311a1394f255bb48c2fccfc154))

## [0.30.0](https://github.com/oore-ci/oore-client-js/compare/v0.29.0...v0.30.0) (2026-10-27)


### Features

* **schema:** choose a build's workflow and list a pipeline's workflows ([#81](https://github.com/oore-ci/oore-client-js/issues/81)) ([ead16b1](https://github.com/oore-ci/oore-client-js/commit/ead16b1773e7daee58ee65d83cfa592668fea03f))

## [0.29.0](https://github.com/oore-ci/oore-client-js/compare/v0.28.0...v0.29.0) (2026-10-27)


### Features

* **schema:** store errors and Apple's status on releases ([#79](https://github.com/oore-ci/oore-client-js/issues/79)) ([c489d9e](https://github.com/oore-ci/oore-client-js/commit/c489d9e31c74a7e481bfef35860a9827655caa51))

## [0.28.0](https://github.com/oore-ci/oore-client-js/compare/v0.27.0...v0.28.0) (2026-10-26)


### Features

* **schema:** concurrent builds per runner ([#77](https://github.com/oore-ci/oore-client-js/issues/77)) ([dd08097](https://github.com/oore-ci/oore-client-js/commit/dd08097c177bd418a57c3d741e0b4fb14dfee8f8))

## [0.27.0](https://github.com/oore-ci/oore-client-js/compare/v0.26.0...v0.27.0) (2026-10-24)


### Features

* **schema:** build analysis and `.oore.yaml` target size budgets ([#75](https://github.com/oore-ci/oore-client-js/issues/75)) ([7afd60a](https://github.com/oore-ci/oore-client-js/commit/7afd60a17e107b76338fdacb5dd595e361e042d7))

## [0.26.0](https://github.com/oore-ci/oore-client-js/compare/v0.25.0...v0.26.0) (2026-10-24)


### Features

* **schema:** per-environment promotion approvers ([#73](https://github.com/oore-ci/oore-client-js/issues/73)) ([c9a9d81](https://github.com/oore-ci/oore-client-js/commit/c9a9d817b48b2210bc14a367dbefdf29bd2ae3a4))

## [0.25.0](https://github.com/oore-ci/oore-client-js/compare/v0.24.0...v0.25.0) (2026-10-24)


### Features

* **schema:** importPipelineYaml ([#71](https://github.com/oore-ci/oore-client-js/issues/71)) ([3d6d773](https://github.com/oore-ci/oore-client-js/commit/3d6d773862392a333c5d969f729bd2859f895da6))

## [0.24.0](https://github.com/oore-ci/oore-client-js/compare/v0.23.0...v0.24.0) (2026-10-24)


### Features

* **schema:** size_budget on pipelines ([#69](https://github.com/oore-ci/oore-client-js/issues/69)) ([bbecff3](https://github.com/oore-ci/oore-client-js/commit/bbecff3b86d1d420b2b54dc29c4aba6969752933))

## [0.23.0](https://github.com/oore-ci/oore-client-js/compare/v0.22.0...v0.23.0) (2026-10-24)


### Features

* **schema:** submit_for_review on project environments ([#67](https://github.com/oore-ci/oore-client-js/issues/67)) ([286fa39](https://github.com/oore-ci/oore-client-js/commit/286fa39025598a1d13dff2e3cb1c7e0d54ab791e))

## [0.22.0](https://github.com/oore-ci/oore-client-js/compare/v0.21.0...v0.22.0) (2026-10-24)


### Features

* **schema:** export pipeline settings as `.oore.yaml` ([#65](https://github.com/oore-ci/oore-client-js/issues/65)) ([be41638](https://github.com/oore-ci/oore-client-js/commit/be416382ca0282a060acaf5c9579e0a3da7af5ad))

## [0.21.0](https://github.com/oore-ci/oore-client-js/compare/v0.20.0...v0.21.0) (2026-10-24)


### Features

* **schema:** v2 publish step and TestFlight group fields ([#63](https://github.com/oore-ci/oore-client-js/issues/63)) ([db6f153](https://github.com/oore-ci/oore-client-js/commit/db6f153a9110c565c542fa7adc9b06abab25af44))

## [0.20.0](https://github.com/oore-ci/oore-client-js/compare/v0.19.0...v0.20.0) (2026-10-24)


### Features

* **schema:** pipeline workflow selection ([#61](https://github.com/oore-ci/oore-client-js/issues/61)) ([e781892](https://github.com/oore-ci/oore-client-js/commit/e781892cc057dc9517f09c2d5472c5f4ff6e134a))

## [0.19.0](https://github.com/oore-ci/oore-client-js/compare/v0.18.0...v0.19.0) (2026-10-24)


### Features

* **schema:** pipeline plan preview ([#59](https://github.com/oore-ci/oore-client-js/issues/59)) ([503917e](https://github.com/oore-ci/oore-client-js/commit/503917e4c9300cfe8c8d9e7f98d87d4017fe2a2f))

## [0.18.0](https://github.com/oore-ci/oore-client-js/compare/v0.17.0...v0.18.0) (2026-10-24)


### Features

* **schema:** artifact size report with change from the base branch ([#57](https://github.com/oore-ci/oore-client-js/issues/57)) ([304f6fc](https://github.com/oore-ci/oore-client-js/commit/304f6fc392c9a9c0de2100aea927166860953af3))

## [0.17.0](https://github.com/oore-ci/oore-client-js/compare/v0.16.0...v0.17.0) (2026-10-24)


### Features

* **schema:** project environments and promotions ([#55](https://github.com/oore-ci/oore-client-js/issues/55)) ([aa2a3bf](https://github.com/oore-ci/oore-client-js/commit/aa2a3bfa7f8ffeffab3a66d02f3fff7c1271f434))

## [0.16.0](https://github.com/oore-ci/oore-client-js/compare/v0.15.0...v0.16.0) (2026-10-23)


### Features

* **schema:** tester feedback on builds ([#53](https://github.com/oore-ci/oore-client-js/issues/53)) ([da0508c](https://github.com/oore-ci/oore-client-js/commit/da0508c13164a9fdc16de06e492ee5922f9a780b))

## [0.15.0](https://github.com/oore-ci/oore-client-js/compare/v0.14.0...v0.15.0) (2026-10-23)


### Features

* **schema:** add aab artifact type ([#51](https://github.com/oore-ci/oore-client-js/issues/51)) ([7c96af2](https://github.com/oore-ci/oore-client-js/commit/7c96af2dc362849e6949cb5348248a1038d107dd))

## [0.14.0](https://github.com/oore-ci/oore-client-js/compare/v0.13.0...v0.14.0) (2026-10-23)


### Features

* **schema:** filter builds by trigger, actor and creation time ([#49](https://github.com/oore-ci/oore-client-js/issues/49)) ([37104f4](https://github.com/oore-ci/oore-client-js/commit/37104f4e5c15851d27c3aec55620f72a4821fa17))

## [0.13.0](https://github.com/oore-ci/oore-client-js/compare/v0.12.0...v0.13.0) (2026-10-23)


### Features

* **cli:** oore-dev developer CLI (run, logs, install, status) ([#46](https://github.com/oore-ci/oore-client-js/issues/46)) ([dcb8bdb](https://github.com/oore-ci/oore-client-js/commit/dcb8bdb32db46dfe6b67c0719b5a4e4c6ad73911))
* **msw:** rolling, halted and complete release scenarios ([#45](https://github.com/oore-ci/oore-client-js/issues/45)) ([c5228c0](https://github.com/oore-ci/oore-client-js/commit/c5228c00bb291857463332a538a810000055e246))
* **schema:** add Slack member mappings to notification channels ([#48](https://github.com/oore-ci/oore-client-js/issues/48)) ([de33335](https://github.com/oore-ci/oore-client-js/commit/de33335fc7eacb0a8dbbffa784b072192dc4c8e3))

## [0.12.0](https://github.com/oore-ci/oore-client-js/compare/v0.11.0...v0.12.0) (2026-10-23)


### Features

* **schema:** keep the latest Google Play credentials check ([#42](https://github.com/oore-ci/oore-client-js/issues/42)) ([a605368](https://github.com/oore-ci/oore-client-js/commit/a605368b61f1c4686663bb198016958a5d0daedb))

## [0.11.0](https://github.com/oore-ci/oore-client-js/compare/v0.10.0...v0.11.0) (2026-10-22)


### Features

* **schema:** add the Google Play credentials test ([#40](https://github.com/oore-ci/oore-client-js/issues/40)) ([e90077d](https://github.com/oore-ci/oore-client-js/commit/e90077dd5d4761bf629ae9d625765da5ff248933))

## [0.10.0](https://github.com/oore-ci/oore-client-js/compare/v0.9.0...v0.10.0) (2026-10-22)


### Features

* ship the OpenAPI spec as @oore/client/openapi.json ([#36](https://github.com/oore-ci/oore-client-js/issues/36)) ([bfdea85](https://github.com/oore-ci/oore-client-js/commit/bfdea85c0c370a8f18b47a4f1f79a4ebfa28bccf))


### Bug Fixes

* client stability audit (SSE errors, client defaults, release CI) ([#35](https://github.com/oore-ci/oore-client-js/issues/35)) ([be58bea](https://github.com/oore-ci/oore-client-js/commit/be58beae387fad53b54eb560fc99c90a7eddc0c6))

## [0.9.0](https://github.com/oore-ci/oore-client-js/compare/v0.8.0...v0.9.0) (2026-10-22)


### Features

* **schema:** add store vitals refresh ([#24](https://github.com/oore-ci/oore-client-js/issues/24)) ([bf3c3c1](https://github.com/oore-ci/oore-client-js/commit/bf3c3c19493635be7d3042b9e5af55aa8a7fcb27))

## [0.8.0](https://github.com/oore-ci/oore-client-js/compare/v0.7.0...v0.8.0) (2026-10-22)


### Features

* **schema:** add store vitals ([#22](https://github.com/oore-ci/oore-client-js/issues/22)) ([ad442c9](https://github.com/oore-ci/oore-client-js/commit/ad442c90a2c6a9f81f5ed68fc723a9855b302eac))

## [0.7.0](https://github.com/oore-ci/oore-client-js/compare/v0.6.0...v0.7.0) (2026-10-22)


### Features

* **schema:** add build insights ([#20](https://github.com/oore-ci/oore-client-js/issues/20)) ([9f89845](https://github.com/oore-ci/oore-client-js/commit/9f8984584689bf1a82713aad055fa00635aa9b84))
* **schema:** add shared App Store Connect keys ([#19](https://github.com/oore-ci/oore-client-js/issues/19)) ([c601ab0](https://github.com/oore-ci/oore-client-js/commit/c601ab06b3bff515876aed96a8d13a3132f158c4))

## [0.6.0](https://github.com/oore-ci/oore-client-js/compare/v0.5.0...v0.6.0) (2026-10-21)


### Features

* **schema:** add build step retry ([#17](https://github.com/oore-ci/oore-client-js/issues/17)) ([ca5de72](https://github.com/oore-ci/oore-client-js/commit/ca5de728726df5150c1c1d81854f267e6f86b341))

## [0.5.0](https://github.com/oore-ci/oore-client-js/compare/v0.4.0...v0.5.0) (2026-10-21)


### Features

* **schema:** add build test results ([#15](https://github.com/oore-ci/oore-client-js/issues/15)) ([754e005](https://github.com/oore-ci/oore-client-js/commit/754e005b70bbe35253c22540b70040919a2d1bea))

## [0.4.0](https://github.com/oore-ci/oore-client-js/compare/v0.3.0...v0.4.0) (2026-10-21)


### Features

* **events:** add a typed live event subscriber ([#12](https://github.com/oore-ci/oore-client-js/issues/12)) ([1f6cd3e](https://github.com/oore-ci/oore-client-js/commit/1f6cd3e1a8d3582ad7cc55659c6bbf4ccf0dae2d))
* **schema:** add pipeline triggers, timeouts, approvals and isolation ([#14](https://github.com/oore-ci/oore-client-js/issues/14)) ([4a2078b](https://github.com/oore-ci/oore-client-js/commit/4a2078bbdd41606c9ccf6874ad96681b27aae257))

## [0.3.0](https://github.com/oore-ci/oore-client-js/compare/v0.2.0...v0.3.0) (2026-10-20)


### Features

* **schema:** add App Store publishing and Play version check ([#10](https://github.com/oore-ci/oore-client-js/issues/10)) ([7de9475](https://github.com/oore-ci/oore-client-js/commit/7de94757ad5a12865f888d9ee7d1709e4ef1bb90))

## [0.2.0](https://github.com/oore-ci/oore-client-js/compare/v0.1.0...v0.2.0) (2026-10-20)


### Features

* **schema:** add release and rollout endpoints ([#7](https://github.com/oore-ci/oore-client-js/issues/7)) ([224653f](https://github.com/oore-ci/oore-client-js/commit/224653fe5bf42b436118e34762b75ec291af4b09))

## 0.1.0 (2026-08-20)


### Features

* add generated Oore API client ([022c659](https://github.com/oore-ci/oore-client-js/commit/022c659de3b82ce3e7cccdf3a80171bea3f6b976))


### Bug Fixes

* **release:** start package at 0.1.0 ([0546be6](https://github.com/oore-ci/oore-client-js/commit/0546be6b993766e283afcc6940920f93c938aa6f))
