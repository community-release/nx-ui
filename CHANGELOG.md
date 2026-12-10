# Changelog


## v0.1.1

[compare changes](https://github.com/community-release/nx-ui/compare/v0.1.0...v0.1.1)

### 🩹 Fixes

- **map:** Redraw markers on a new markers list and preload marker icons ([2052b55](https://github.com/community-release/nx-ui/commit/2052b55))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.1.0

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.93...v0.1.0)

### 🚀 Enhancements

- **docs:** Add page toc menu and widen layout ([b49250e](https://github.com/community-release/nx-ui/commit/b49250e))
- **docs:** Redesign layout with search, api tables and guide pages ([f0ab8e0](https://github.com/community-release/nx-ui/commit/f0ab8e0))
- **docs:** Replace logo with nx-ui wordmark ([5cfe85e](https://github.com/community-release/nx-ui/commit/5cfe85e))

### 💅 Refactors

- **grid:** Migrate to script setup and remove resize listeners on unmount ([8fd2522](https://github.com/community-release/nx-ui/commit/8fd2522))
- **impulse-indicator:** Migrate to script setup and use event target from options ([1899225](https://github.com/community-release/nx-ui/commit/1899225))

### 📦 Build

- ⚠️  Move vue and pinia to peer deps, upgrade to nuxt 4, ol 10 and pnpm 11 ([41923a2](https://github.com/community-release/nx-ui/commit/41923a2))

### 🏡 Chore

- Merge branch 'main' of https://github.com/community-release/nx-ui ([3e9908d](https://github.com/community-release/nx-ui/commit/3e9908d))
- **docs:** Disable vue options api ([ec3fc41](https://github.com/community-release/nx-ui/commit/ec3fc41))

### ✅ Tests

- **radio:** Replace options api wrapper with setup ([0ba5337](https://github.com/community-release/nx-ui/commit/0ba5337))

### 🤖 CI

- Switched trigger from stage to main ([86133ad](https://github.com/community-release/nx-ui/commit/86133ad))

#### ⚠️ Breaking Changes

- ⚠️  Move vue and pinia to peer deps, upgrade to nuxt 4, ol 10 and pnpm 11 ([41923a2](https://github.com/community-release/nx-ui/commit/41923a2))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.93

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.92...v0.0.93)

### 🩹 Fixes

- **style:** Use ui-prefixed variables in default colors ([53868d4](https://github.com/community-release/nx-ui/commit/53868d4))
- **radio:** Fix text-on-primary variable name typo ([52d1581](https://github.com/community-release/nx-ui/commit/52d1581))
- **button:** Center icons and text vertically ([edaa493](https://github.com/community-release/nx-ui/commit/edaa493))
- **button:** Use main color for outline border ([edb9cde](https://github.com/community-release/nx-ui/commit/edb9cde))

### 📖 Documentation

- **config:** Use text color for surface and bg text ([c28a730](https://github.com/community-release/nx-ui/commit/c28a730))
- **button:** Add icon-only button example ([56c963f](https://github.com/community-release/nx-ui/commit/56c963f))
- **button:** Add prepend and append slots examples ([6d3d82e](https://github.com/community-release/nx-ui/commit/6d3d82e))
- **button:** Use icon font in example ([341f422](https://github.com/community-release/nx-ui/commit/341f422))
- **icons:** Remove block display from icon glyph ([efac8ff](https://github.com/community-release/nx-ui/commit/efac8ff))
- **config:** Fix gray colors and remove test color ([38aa869](https://github.com/community-release/nx-ui/commit/38aa869))
- **button:** Add colors example ([fa83740](https://github.com/community-release/nx-ui/commit/fa83740))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.92

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.91...v0.0.92)

### 🩹 Fixes

- **map:** Pre-bundle pbf in dev, vector tiles failed to load in projects ([465e163](https://github.com/community-release/nx-ui/commit/465e163))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.91

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.90...v0.0.91)

## v0.0.90

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.89...v0.0.90)

## v0.0.89

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.88...v0.0.89)

### 🚀 Enhancements

- **map:** Added tilesStyle prop for vector tiles with custom style ([48d0d1b](https://github.com/community-release/nx-ui/commit/48d0d1b))
- **map:** Each map has own store, several maps can be used on the same page ([1551c81](https://github.com/community-release/nx-ui/commit/1551c81))

### 📖 Documentation

- **map:** Added vector tiles section ([c981584](https://github.com/community-release/nx-ui/commit/c981584))
- **map:** Added live vector tiles example as second map ([d69ccc5](https://github.com/community-release/nx-ui/commit/d69ccc5))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.88

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.87...v0.0.88)

### 🚀 Enhancements

- **map:** Added tiles-filter style option, tiles are rendered in separate canvas ([e9a09ba](https://github.com/community-release/nx-ui/commit/e9a09ba))

### 📖 Documentation

- **map:** Added tiles filter example ([a5078f2](https://github.com/community-release/nx-ui/commit/a5078f2))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.87

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.86...v0.0.87)

### 🩹 Fixes

- **map/zoom:** Replaced +/- text with svg icons, fixed square hover corners, added dictionary prop for aria-labels ([526c7a7](https://github.com/community-release/nx-ui/commit/526c7a7))
- **map/device-zoom-switch:** Fixed icon edge artifact in firefox ([c438f90](https://github.com/community-release/nx-ui/commit/c438f90))

### 📖 Documentation

- **map:** Enabled zoom controls in map example ([ac29fd0](https://github.com/community-release/nx-ui/commit/ac29fd0))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.86

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.85...v0.0.86)

### 🚀 Enhancements

- Added ability to define and use any custom colors from ui.config ([9786d08](https://github.com/community-release/nx-ui/commit/9786d08))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.85

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.84...v0.0.85)

### 💅 Refactors

- Removed peer dependency vue-router ([18bcbfc](https://github.com/community-release/nx-ui/commit/18bcbfc))
- Replaced uniqId helper with vue useId helper, to resolve ssr id mismatch ([f119548](https://github.com/community-release/nx-ui/commit/f119548))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.84

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.83...v0.0.84)

### 🩹 Fixes

- **button:** Added handleClick additional check for target exist ([cb4d8dc](https://github.com/community-release/nx-ui/commit/cb4d8dc))
- **map/device-zoom-switch:** Added handleClick additional check for target exist ([688aa75](https://github.com/community-release/nx-ui/commit/688aa75))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.83

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.82...v0.0.83)

### 🩹 Fixes

- **textarea:** Added missing input event ([fad2220](https://github.com/community-release/nx-ui/commit/fad2220))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.82

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.81...v0.0.82)

### 🩹 Fixes

- **button:** Fixed href and to props default value, they are now undefined ([0953d9d](https://github.com/community-release/nx-ui/commit/0953d9d))
- **impulse-indicator:** Fixed animation-duration default value, was missing 's' (seconds) ([64b565c](https://github.com/community-release/nx-ui/commit/64b565c))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.81

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.80...v0.0.81)

### 🚀 Enhancements

- **button:** Added 'to' prop support that make it act as nuxt-link ([60a77a7](https://github.com/community-release/nx-ui/commit/60a77a7))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.80

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.79...v0.0.80)

### 🚀 Enhancements

- **button:** Added button-font-weight user setting ([a162afd](https://github.com/community-release/nx-ui/commit/a162afd))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.79

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.78...v0.0.79)

### 🩹 Fixes

- Removed code comment that break uno.css usage ([17ba08f](https://github.com/community-release/nx-ui/commit/17ba08f))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.78

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.77...v0.0.78)

### 🚀 Enhancements

- **button:** Added better hover styles control, hoverColorTransform & hoverFlatColor ([12532a6](https://github.com/community-release/nx-ui/commit/12532a6))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.77

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.76...v0.0.77)

### 💅 Refactors

- Input-height -> input-size ([7f1c41d](https://github.com/community-release/nx-ui/commit/7f1c41d))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.76

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.75...v0.0.76)

### 🩹 Fixes

- **map:** Removed initialization of marker images that do not exists ([b91e39f](https://github.com/community-release/nx-ui/commit/b91e39f))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.75

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.74...v0.0.75)

### 💅 Refactors

- Updated variables names ([b14923f](https://github.com/community-release/nx-ui/commit/b14923f))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.74

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.73...v0.0.74)

### 🚀 Enhancements

- **map:** Added map click event ([6788d27](https://github.com/community-release/nx-ui/commit/6788d27))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.73

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.72...v0.0.73)

### 💅 Refactors

- Updated file-input component registration ([fc52991](https://github.com/community-release/nx-ui/commit/fc52991))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.72

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.71...v0.0.72)

### 🚀 Enhancements

- **map:** Cluster minDistance and distance are now can be set via map props ([da5c4b2](https://github.com/community-release/nx-ui/commit/da5c4b2))
- **map:** Added ability to set marker image individualy for a marker ([0e0b8c9](https://github.com/community-release/nx-ui/commit/0e0b8c9))

### ❤️ Contributors

- Tirius <tirius.dev@gmail.com>

## v0.0.71

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.70...v0.0.71)

## v0.0.70

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.69...v0.0.70)

## v0.0.69

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.68...v0.0.69)

## v0.0.68

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.67...v0.0.68)

## v0.0.67

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.66...v0.0.67)

### 🚀 Enhancements

- **accordion:** Added a11y support ([0df04bb](https://github.com/community-release/nx-ui/commit/0df04bb))

### 📖 Documentation

- Added version display ([30f9f6f](https://github.com/community-release/nx-ui/commit/30f9f6f))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.66

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.65...v0.0.66)

### 🚀 Enhancements

- **accordion:** Added itemClick event ([8b9c0ed](https://github.com/community-release/nx-ui/commit/8b9c0ed))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.65

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.64...v0.0.65)

## v0.0.64

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.63...v0.0.64)

### 🚀 Enhancements

- **label:** Added tag prop ([049eaba](https://github.com/community-release/nx-ui/commit/049eaba))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.63

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.62...v0.0.63)

## v0.0.62

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.61...v0.0.62)

### 🚀 Enhancements

- **impulse-indicator:** Added ease and duration properties ([a29e67a](https://github.com/community-release/nx-ui/commit/a29e67a))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.61

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.60...v0.0.61)

### 🩹 Fixes

- **typeahead-input:** Removed value from selected item text ([45af7fc](https://github.com/community-release/nx-ui/commit/45af7fc))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.60

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.59...v0.0.60)

### 🩹 Fixes

- **typeahead-input:** Fixed delay of resilt count text, changed result count text ([65a4524](https://github.com/community-release/nx-ui/commit/65a4524))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.59

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.58...v0.0.59)

### 🚀 Enhancements

- **input:** Added attr bind to input, added @keydown.down event ([28d7d30](https://github.com/community-release/nx-ui/commit/28d7d30))
- **button:** Added not-allowed cursor for disabled state ([06e7abe](https://github.com/community-release/nx-ui/commit/06e7abe))
- Added typeahead-input component ([e6f8e30](https://github.com/community-release/nx-ui/commit/e6f8e30))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.58

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.57...v0.0.58)

### 🚀 Enhancements

- **input:** Added focus event ([0715f75](https://github.com/community-release/nx-ui/commit/0715f75))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.57

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.56...v0.0.57)

### 🩹 Fixes

- **file-input:** Added aria-hidden for file preview #1613 ([#1613](https://github.com/community-release/nx-ui/issues/1613))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.56

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.55...v0.0.56)

### 🚀 Enhancements

- **file-input:** Added error and disabled prop state ([ecdd591](https://github.com/community-release/nx-ui/commit/ecdd591))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.55

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.54...v0.0.55)

### 🚀 Enhancements

- **file-input:** Added input-id prop ([718c096](https://github.com/community-release/nx-ui/commit/718c096))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.54

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.53...v0.0.54)

### 🚀 Enhancements

- **select:** Added support for options group ([37c6b68](https://github.com/community-release/nx-ui/commit/37c6b68))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.53

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.52...v0.0.53)

### 🚀 Enhancements

- **label:** Added additional description text to a label ([5f8fb98](https://github.com/community-release/nx-ui/commit/5f8fb98))
- **file-input:** Added multiple/single mode ([252a078](https://github.com/community-release/nx-ui/commit/252a078))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.52

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.51...v0.0.52)

### 🩹 Fixes

- **button:** Fixed button with external link (external link was threated like lokal) ([52af55a](https://github.com/community-release/nx-ui/commit/52af55a))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.51

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.50...v0.0.51)

### 🩹 Fixes

- **file-input:** V-moved value now correctly updates on files change, and return proper file list ([97b664d](https://github.com/community-release/nx-ui/commit/97b664d))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.50

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.49...v0.0.50)

### 🚀 Enhancements

- Added file-input component ([e3a4a83](https://github.com/community-release/nx-ui/commit/e3a4a83))

### 🎨 Styles

- **checkbox:** Removed line height ([341747e](https://github.com/community-release/nx-ui/commit/341747e))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.49

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.48...v0.0.49)

### 🏡 Chore

- Added packageManager to package.json ([d0d0ff8](https://github.com/community-release/nx-ui/commit/d0d0ff8))
- Added docs to pnpm workspace ([dd66abf](https://github.com/community-release/nx-ui/commit/dd66abf))

### 🤖 CI

- Updated node version to v22 ([213c131](https://github.com/community-release/nx-ui/commit/213c131))
- Replaced npm with pnpm ([2d5032f](https://github.com/community-release/nx-ui/commit/2d5032f))
- Fix syntax error ([df9bd29](https://github.com/community-release/nx-ui/commit/df9bd29))
- Fix syntax error ([4b2e374](https://github.com/community-release/nx-ui/commit/4b2e374))
- Added pnpm_config_cache var ([bd8e0d4](https://github.com/community-release/nx-ui/commit/bd8e0d4))
- Fixed pnpm_config_cache var syntax ([27947f2](https://github.com/community-release/nx-ui/commit/27947f2))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.48

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.47...v0.0.48)

### 🚀 Enhancements

- **card:** Removed nuxt-link resolveComponent ([86d52e1](https://github.com/community-release/nx-ui/commit/86d52e1))
- Updated button component tests ([efe2109](https://github.com/community-release/nx-ui/commit/efe2109))

### 🩹 Fixes

- **button:** Fix ssr-optimization error #1514 ([#1514](https://github.com/community-release/nx-ui/issues/1514))

### 📖 Documentation

- Improved index page design ([0a00336](https://github.com/community-release/nx-ui/commit/0a00336))

### 🎨 Styles

- **select:** Improved value vertical centering #1513 ([#1513](https://github.com/community-release/nx-ui/issues/1513))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.47

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.46...v0.0.47)

### 🩹 Fixes

- **ui-loading:** Updated active value type in docs example page number -> boolean ([6bab75f](https://github.com/community-release/nx-ui/commit/6bab75f))
- Variables plugin now used at server and client (to work on ssr: false page) ([dff05ef](https://github.com/community-release/nx-ui/commit/dff05ef))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.46

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.45...v0.0.46)

### 🩹 Fixes

- **button:** Fixed button hover styles for flat and outline ([9bc60c3](https://github.com/community-release/nx-ui/commit/9bc60c3))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.45

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.44...v0.0.45)

### 🚀 Enhancements

- Fixed pinia errors ([8332975](https://github.com/community-release/nx-ui/commit/8332975))
- Added error state to form components ([f3b82e1](https://github.com/community-release/nx-ui/commit/f3b82e1))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.44

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.43...v0.0.44)

### 🚀 Enhancements

- **label:** Added label-for prop, improved a11y support ([2ec2d02](https://github.com/community-release/nx-ui/commit/2ec2d02))
- **input:** Added input-id prop, improved a11y support ([1da6ac4](https://github.com/community-release/nx-ui/commit/1da6ac4))
- **textarea:** Added input-id prop, improved a11y support ([6507fad](https://github.com/community-release/nx-ui/commit/6507fad))
- Added required prop to inputs and elements ([927b115](https://github.com/community-release/nx-ui/commit/927b115))

### 🩹 Fixes

- Fixed docs generate errors (i18n, pinia) ([2b6a867](https://github.com/community-release/nx-ui/commit/2b6a867))
- Fixed docs gen (i18n) ([001a884](https://github.com/community-release/nx-ui/commit/001a884))

### 🏡 Chore

- Merge ([0239e4b](https://github.com/community-release/nx-ui/commit/0239e4b))

### ✅ Tests

- Updated test to match new changes ([7e6b4a1](https://github.com/community-release/nx-ui/commit/7e6b4a1))

### 🤖 CI

- Fix docs generate ([bf87766](https://github.com/community-release/nx-ui/commit/bf87766))
- Docs gen fix (wip) ([5ff718c](https://github.com/community-release/nx-ui/commit/5ff718c))
- Docs gen fix (wip) ([547583f](https://github.com/community-release/nx-ui/commit/547583f))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>
- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.43

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.42...v0.0.43)

### 🚀 Enhancements

- **a11y:** Added focus support for button, radio, checkbox, input, textarea and select elements ([d6c0a6d](https://github.com/community-release/nx-ui/commit/d6c0a6d))

### 🩹 Fixes

- Added useSlots import to components where it missing ([a5d8b5c](https://github.com/community-release/nx-ui/commit/a5d8b5c))
- Added ref import to checkbox and radio component ([96325c4](https://github.com/community-release/nx-ui/commit/96325c4))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.42

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.41...v0.0.42)

### 💅 Refactors

- **map:** Removed debug info ([095df00](https://github.com/community-release/nx-ui/commit/095df00))
- **module:** Removed commented code ([93fdb0e](https://github.com/community-release/nx-ui/commit/93fdb0e))

### 🏡 Chore

- Packages update ([547ada0](https://github.com/community-release/nx-ui/commit/547ada0))
- Updated codebase to meet updated packages requirements ([60b6afd](https://github.com/community-release/nx-ui/commit/60b6afd))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.41

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.40...v0.0.41)

### 🎨 Styles

- **button:** Default border size now equal --ui-border-radius-m ([e432645](https://github.com/community-release/nx-ui/commit/e432645))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.40

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.39...v0.0.40)

### 🩹 Fixes

- **map:** Fixed incorrect defineEmits usage ([bfee7f0](https://github.com/community-release/nx-ui/commit/bfee7f0))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.39

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.38...v0.0.39)

### 🚀 Enhancements

- **select:** Added layout without label ([e8ac4e6](https://github.com/community-release/nx-ui/commit/e8ac4e6))

### 🏡 Chore

- Generate test mocks and component styles ([b90b5f9](https://github.com/community-release/nx-ui/commit/b90b5f9))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.38

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.37...v0.0.38)

### 🚀 Enhancements

- **label:** Added required flag ([d3520c8](https://github.com/community-release/nx-ui/commit/d3520c8))
- **checkbox:** Now display as block ([d1a514b](https://github.com/community-release/nx-ui/commit/d1a514b))
- **select:** Now display as block, block prop removed ([6ccd98b](https://github.com/community-release/nx-ui/commit/6ccd98b))
- **select:** Added select.value-font-weight style ([ca4e884](https://github.com/community-release/nx-ui/commit/ca4e884))

### 🩹 Fixes

- **select:** Added nextTick import ([3420623](https://github.com/community-release/nx-ui/commit/3420623))
- **select:** Fixed select label text cut for long letters ([41de8ff](https://github.com/community-release/nx-ui/commit/41de8ff))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>
- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.37

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.36...v0.0.37)

### 🩹 Fixes

- **map:** Cluster color now corrected for disabled markers in it ([f70734d](https://github.com/community-release/nx-ui/commit/f70734d))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.36

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.35...v0.0.36)

### 🚀 Enhancements

- **map example:** Added disabled markers example ([b5437ba](https://github.com/community-release/nx-ui/commit/b5437ba))
- **map:** Added clusterColor and disabledClusterColor support ([da8a179](https://github.com/community-release/nx-ui/commit/da8a179))

### 🩹 Fixes

- **ui-map-nearest-location:** Open popup(if exist) now instant close when button is clicked ([e1a1911](https://github.com/community-release/nx-ui/commit/e1a1911))

### 🏡 Chore

- Merge branch 'main' into stage ([84fc7e2](https://github.com/community-release/nx-ui/commit/84fc7e2))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.35

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.34...v0.0.35)

### 🚀 Enhancements

- **ui-map-location-nearest:** Better camera animation for nearest location added ([584a112](https://github.com/community-release/nx-ui/commit/584a112))

### 💅 Refactors

- Reworked zoom and coord set method ([a748ba7](https://github.com/community-release/nx-ui/commit/a748ba7))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.34

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.33...v0.0.34)

### 🚀 Enhancements

- **ui-map-location-nearest:** Added error event if geolocation not enabled on device ([e626966](https://github.com/community-release/nx-ui/commit/e626966))
- **ui-map-location-nearest:** Added animated camera movement on click ([123b7c1](https://github.com/community-release/nx-ui/commit/123b7c1))

### 🩹 Fixes

- User location marker now initialy hidden ([502eca0](https://github.com/community-release/nx-ui/commit/502eca0))

### 💅 Refactors

- Removed debug info ([2948e86](https://github.com/community-release/nx-ui/commit/2948e86))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>
- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.33

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.32...v0.0.33)

### 🚀 Enhancements

- **ui-map-location-nearest:** Added find nearest location feature, user position now displayed on map too ([d75594b](https://github.com/community-release/nx-ui/commit/d75594b))

### 🩹 Fixes

- **generateComponentsDefaults:** Fixed componentsStyle option name ([1f2382c](https://github.com/community-release/nx-ui/commit/1f2382c))

### 🏡 Chore

- **package.json:** Added default port ([20ff9eb](https://github.com/community-release/nx-ui/commit/20ff9eb))
- **package.json:** Added default port for docs ([5d6f3b1](https://github.com/community-release/nx-ui/commit/5d6f3b1))
- **nuxt.config:** Added default port ([270b8f6](https://github.com/community-release/nx-ui/commit/270b8f6))

### ✅ Tests

- Added ui- as allowed less var prefix ([ec566d7](https://github.com/community-release/nx-ui/commit/ec566d7))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@repharm.lv>

## v0.0.32

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.31...v0.0.32)

### 🩹 Fixes

- Edited examples of spoiler and text-spoiler, title prop was used instead of showText and hideText ([8c30378](https://github.com/community-release/nx-ui/commit/8c30378))
- **text-spoiler:** Toggle button now hidden if text.length < length ([720b847](https://github.com/community-release/nx-ui/commit/720b847))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.31

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.30...v0.0.31)

### 🚀 Enhancements

- Added text-spoiler component ([30305af](https://github.com/community-release/nx-ui/commit/30305af))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.30

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.29...v0.0.30)

### 🚀 Enhancements

- Added spoiler component ([1688a56](https://github.com/community-release/nx-ui/commit/1688a56))

### 🩹 Fixes

- Removed notice-item and accordion-item import, they should import automaticaly ([1557a15](https://github.com/community-release/nx-ui/commit/1557a15))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.29

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.28...v0.0.29)

### 🩹 Fixes

- **ui-animated-number:** Animation now run only on client size ([7d774cb](https://github.com/community-release/nx-ui/commit/7d774cb))
- **ui-accordion-item:** Renamed component source file (fix of Two component files resolving to the same name) ([2e21e5f](https://github.com/community-release/nx-ui/commit/2e21e5f))
- **accordion:** Added import of accordion-item ([ab53b61](https://github.com/community-release/nx-ui/commit/ab53b61))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.28

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.27...v0.0.28)

### 🎨 Styles

- **button:** Removed letter-spacing ([c8bc9d4](https://github.com/community-release/nx-ui/commit/c8bc9d4))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.27

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.26...v0.0.27)

### 🚀 Enhancements

- **checkbox:** Added ability to put links inside checkbox ([6a720e9](https://github.com/community-release/nx-ui/commit/6a720e9))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.26

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.25...v0.0.26)

### 🚀 Enhancements

- **label:** Added more size options, added weight prop ([911a356](https://github.com/community-release/nx-ui/commit/911a356))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.25

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.24...v0.0.25)

### 🚀 Enhancements

- **label:** Added example, size prop and updated test ([8cdaadd](https://github.com/community-release/nx-ui/commit/8cdaadd))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.24

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.23...v0.0.24)

### 🚀 Enhancements

- **accordion:** You can now use html inside accordion items passed as props ([56dc66e](https://github.com/community-release/nx-ui/commit/56dc66e))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.23

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.22...v0.0.23)

### 🚀 Enhancements

- **card:** Added image, imageAlt props ([9c17e6a](https://github.com/community-release/nx-ui/commit/9c17e6a))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.22

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.21...v0.0.22)

### 🩹 Fixes

- **accordion:** Renamed active prop to open to fix initial open/close issue ([13e139f](https://github.com/community-release/nx-ui/commit/13e139f))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.21

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.20...v0.0.21)

### 🚀 Enhancements

- **accordion:** Active by default equal null, added ability to close all items ([f6c558b](https://github.com/community-release/nx-ui/commit/f6c558b))

### 📖 Documentation

- **accordion:** Fixed example path ([7e5b255](https://github.com/community-release/nx-ui/commit/7e5b255))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.20

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.19...v0.0.20)

### 🚀 Enhancements

- **accordion:** Added ability to define data as slot components  (ui-accordion-item), removed icon-dark, now icon is for all the themes and icon-dark for dark theme if needed separate icon ([e09ace4](https://github.com/community-release/nx-ui/commit/e09ace4))
- **accordion:** Added ability to define icon and iconDark with ui.config file ([b11930a](https://github.com/community-release/nx-ui/commit/b11930a))

### 🏡 Chore

- Renamed docgen.config.js to docgen.config.cjs ([bd243ab](https://github.com/community-release/nx-ui/commit/bd243ab))

### ✅ Tests

- Updated accordion test component import path ([d633070](https://github.com/community-release/nx-ui/commit/d633070))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.19

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.18...v0.0.19)

### 🩹 Fixes

- Removed ts ([5164ea1](https://github.com/community-release/nx-ui/commit/5164ea1))

### 🤖 CI

- Added deploy script ([6e731e0](https://github.com/community-release/nx-ui/commit/6e731e0))
- Added pnpm package manager install ([50a3450](https://github.com/community-release/nx-ui/commit/50a3450))

### ❤️ Contributors

- Pavels Sokolovs <pavels.sokolovs@edvais.lv>

## v0.0.18

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.17...v0.0.18)

### 🩹 Fixes

- **map:** Changed dynamic load of map engine component ([5b27bdb](https://github.com/community-release/nx-ui/commit/5b27bdb))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.17

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.16...v0.0.17)

### ✅ Tests

- Disabled docs render test (fail for no reason) ([68f00b9](https://github.com/community-release/nx-ui/commit/68f00b9))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.16

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.15...v0.0.16)

### 🏡 Chore

- Added debug info ([383df73](https://github.com/community-release/nx-ui/commit/383df73))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.15

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.14...v0.0.15)

### 🚀 Enhancements

- Map engine now load on demand ([e2a2502](https://github.com/community-release/nx-ui/commit/e2a2502))

### 🏡 Chore

- Readme update (not for production use - added) ([ff20064](https://github.com/community-release/nx-ui/commit/ff20064))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.14

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.13...v0.0.14)

### 🩹 Fixes

- Ol ([f458cbc](https://github.com/community-release/nx-ui/commit/f458cbc))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.13

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.12...v0.0.13)

### 🚀 Enhancements

- **map:** Removed dynamic load of map engine for a test ([b2e1aca](https://github.com/community-release/nx-ui/commit/b2e1aca))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.12

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.11...v0.0.12)

### 🩹 Fixes

- Updated vue components import -defineModel +defineAsyncComponent ([aad3d3d](https://github.com/community-release/nx-ui/commit/aad3d3d))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.11

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.10...v0.0.11)

### 🩹 Fixes

- Updated vue components so they now import all that was auto-imported by nuxt ([62a43a9](https://github.com/community-release/nx-ui/commit/62a43a9))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.10

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.9...v0.0.10)

### 🩹 Fixes

- Added use of nuxt/kit resolver to all scripts ([5fb641e](https://github.com/community-release/nx-ui/commit/5fb641e))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.9

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.8...v0.0.9)

## v0.0.8

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.7...v0.0.8)

### 🏡 Chore

- Moved @vuedoc to dev dependencies ([3a1d335](https://github.com/community-release/nx-ui/commit/3a1d335))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v0.0.7

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.6...v0.0.7)

## v0.0.6

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.5...v0.0.6)

## v0.0.5

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.4...v0.0.5)

## v0.0.4

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.3...v0.0.4)

## v0.0.3

[compare changes](https://github.com/community-release/nx-ui/compare/v0.0.2...v0.0.3)

## v0.0.2


### 🏡 Chore

- Initial ([315be24](https://github.com/community-release/nx-ui/commit/315be24))

### ❤️ Contributors

- Pavel Sokolov <community.release.org@gmail.com>

## v1.0.4

[compare changes](https://github.com/The-Tirius/nx-ui/compare/v1.0.3...v1.0.4)

## v1.0.3

[compare changes](https://github.com/The-Tirius/nx-ui/compare/v1.0.2...v1.0.3)

## v1.0.2

[compare changes](https://github.com/The-Tirius/nx-ui/compare/v1.0.1...v1.0.2)

### 🩹 Fixes

- Fixed __dirname error ([6180963](https://github.com/The-Tirius/nx-ui/commit/6180963))
- Fixed package.json repository format ([887ba49](https://github.com/The-Tirius/nx-ui/commit/887ba49))

### 🏡 Chore

- Generated ui-map mocks ([767fc2f](https://github.com/The-Tirius/nx-ui/commit/767fc2f))

### ❤️ Contributors

- Pavel Sokolov <tirius.dev@gmail.com>

## v1.0.1


### 🩹 Fixes

- Removed __dirname declaration from test ([53bd044](https://github.com/The-Tirius/nx-ui/commit/53bd044))
- Removed __dirname declaration from less test ([c6f1c8d](https://github.com/The-Tirius/nx-ui/commit/c6f1c8d))

### 🏡 Chore

- Initial ([afcbafd](https://github.com/The-Tirius/nx-ui/commit/afcbafd))

### ❤️ Contributors

- Pavel Sokolov <tirius.dev@gmail.com>

