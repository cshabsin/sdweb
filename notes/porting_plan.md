# SD Porting Plan: C++ to TypeScript/Next.js

This document outlines the roadmap for porting the legacy SD square dance simulator.

## Phase 1: The Action Decoder
**Goal:** Transform the legacy DSL action strings into structured TypeScript objects.
- **Task 1.1:** Build a parser for `array [...]` tokens (e.g., `CR1E`, `AL0W`).
  - `C/A`: Clockwise/Anti-clockwise turn.
  - `R/L/S/M`: Right/Left/Steady/Middle roll.
  - `0-7`: Grid slots moved.
  - `N/S/E/W`: Final facing direction.
- **Task 1.2:** Update `scripts/parse_calls.ts` to output these as structured JSON in `calls.json`.
- **Dependencies:** None.

## Phase 2: Formation Geometry & Rotation
**Goal:** Map the abstract `SetupKind` slots to physical screen space.
- **Task 2.1:** Implement **Rotation Logic**. Transform base coordinates based on `setup.rotation` (90°) and `setup.eighthRotation` (45°).
- **Task 2.2:** Implement **Slot Assignment**. Map a dancer's current `(x, y)` back to a formation slot index (0-7).
- **Dependencies:** Coordinate mapping (`formations.json`).

## Phase 3: The Text Matcher (`sdmatch.cpp`)
**Goal:** Allow users to type calls and find the correct definition.
- **Task 3.1:** Implement fuzzy prefix matching for call names.
- **Task 3.2:** Handle wildcards like `<ANYONE>` and `<DIRECTION>`.
- **Task 3.3:** Extract fractions (e.g., "1/2") and map them to movement scaling.
- **Dependencies:** Phase 1 (Structured `calls.json`).

## Phase 4: The Execution Engine
**Goal:** The "Pure Function" heart of the simulator.
- **Task 4.1:** **Basic Execution**: `applyCall(setup, call)`. Update dancer positions, facings, and roles.
- **Task 4.2:** **Concept Application**: Port "meta-call" logic (e.g., "Left", "Tandem", "Concentric").
- **Task 4.3:** **Collision & Validation**: Prevent illegal moves.
- **Dependencies:** Phases 1, 2, and 3.

## Phase 5: Interactive Web UI
**Goal:** A polished, modern frontend.
- **Task 5.1:** Command input with autocomplete.
- **Task 5.2:** State management (History, Undo/Redo).
- **Task 5.3:** SVG Animation (gliding between slots).
- **Dependencies:** All previous phases.

---

## Dependency Graph
1. **Parser Refinement** (Phase 1)
   └── **Text Matcher** (Phase 3)
       └── **Execution Engine** (Phase 4)
           └── **Interactive UI** (Phase 5)
2. **Coordinate Mapping** (Done)
   └── **Rotation/Slot Logic** (Phase 2)
       └── **Execution Engine** (Phase 4)
