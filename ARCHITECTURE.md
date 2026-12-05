# Saltline architecture migration

## Migration boundary

The original `index.html` contained document markup, UI CSS, and a 1.39 MB self-contained JavaScript runtime. The document and styles are now extracted into dedicated files. CSS is split into ordered base, HUD, radio, touch, and menu layers. The original JavaScript is preserved as `src/legacy/saltline-runtime.js` and loaded through the ES-module entry point.

## Why the JavaScript runtime remains intact in this pass

The JavaScript is a single bundled closure containing Three.js r180 internals and Saltline systems. Its local identifiers and initialization sequence are shared across that closure. Splitting it by textual function boundaries would change lexical scope and risks breaking renderer setup, shaders, physics, gameplay, controls, audio, and diagnostic query modes.

The next JavaScript decomposition must be AST-assisted and should first identify and test explicit dependency contracts. Do not extract a subsystem until its inputs, outputs, mutable state, and event dependencies are documented and covered by regression tests.

## Target subsystem boundaries

- `core`: bootstrap, configuration, event bus, frame loop
- `engine`: renderer, materials, physics, quality selection
- `world`: level geometry, backdrop, ground, props
- `entities`: player, enemies, weapon, combat
- `systems`: input, audio, effects, objectives
- `ui`: HUD, menus, settings, controls
- `shaders`: custom shader source and material programs

These are target boundaries, not claims that the bundled runtime has already been decomposed into those modules.

## Runtime invariants

Preserve startup and update-loop ordering. Preserve query parameters and diagnostics including `bench`, `show`, `shot`, `autostart`, `noaudio`, `seed`, `q`, `cam`, and `fov`. Preserve the original markup IDs/classes consumed by the runtime.

## Build and verification

Vite builds to `dist/` with the repository Pages base path. CI performs syntax checks, Chromium smoke tests for the default mission, benchmark mode, and render showcase, then builds and deploys only after verification passes.
