# Changelog

All notable changes to this project are documented here.

## [Unreleased]

### Added

- Pull-request CI for Node 22 with automated tests and production builds
- Regression tests for packing, placement, unit conversion and consumption calculations
- Dependabot configuration for npm and GitHub Actions updates
- Pull request template and dedicated project roadmap
- English-first project documentation and improved website metadata for discoverability

### Fixed

- Auto Arrange can no longer expand an earlier shelf into a later shelf and create overlapping placements
- Empty sheets no longer report full-sheet powder and ink consumption when no artwork is present

### Changed

- Expanded package keywords for DTF, print-shop, prepress and local-first discovery
- Contributing guide now documents the automated quality checks and local-first project conventions
- Application UI, code comments, issue templates and remaining documentation translated from German to English

## [0.2.0] - GitHub-ready Release

### Added

- Quick start panel with workflow and keyboard shortcuts
- Motif size presets in the object panel
- Multi-sheet ZIP export with separate PNGs per sheet
- Project-wide `summary.json` and `summary.txt` in the ZIP for multiple sheets
- Meta tags and web app manifest for GitHub Pages
- CONTRIBUTING, SECURITY and issue templates

### Changed

- Auto Arrange now only works on the active sheet and no longer accidentally moves motifs on other sheets
- Auto Arrange automatically distributes overflow onto new sheets
- GitHub README significantly expanded and made ready for public use
- German UI text improved in several places with correct umlauts
- Added CSS variables for sheet tabs

### Fixed

- Undefined CSS custom properties in the sheet tabs
- ZIP export was previously limited to the currently active sheet

## [0.1.0] - Initial MVP

### Added

- PNG Upload
- Canvas Editor
- Auto Arrange
- Price calculator
- Consumption calculator
- Motif list
- ZIP export
- Dark Mode
- Save/load project
- GitHub Pages Workflow
