# Changelog

## 1.0.4

- Play the butterfly meadow in a browser and see early launches more clearly. Windows builds preserve existing checksums.

## 1.0.3

- Show the full point gain on each net when it catches several butterflies at once.
- Link to an illustrated scoop guide and a score calculator in the README. Include launch steps and controls in the release notes.

## 1.0.2

- Carry the pinned LLVM and MinGW-w64 redistribution notices in both source and Windows ZIPs, with exact-byte checks in the paired-package consumer.
- Preserve gameplay, controls, original artwork and generated sounds. Align version metadata and current download/build instructions with the new package.

## 1.0.1

- Make the documented MinGW GCC fallback build cleanly with warnings treated as errors. Gameplay and controls are unchanged.

## 1.0.0

- Versioned offline Windows x64 game and matching C11 source packages with SHA256 checksums and source/commit manifests.
- Source builds use a checked staging folder, preserve a previous successful build on compile/test failure, and include executable version metadata.
- Clear startup and invalid-command errors, a matching package launcher, and a complete first-play/build/upgrade guide.
- Existing 31-butterfly game modes, rules, controls and original artwork retained; real-timer native round checks added alongside the 360-round simulation suite.
