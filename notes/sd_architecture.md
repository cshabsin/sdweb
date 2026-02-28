# SD Architecture & TypeScript Porting Notes

## Overview
The `SD` software is a highly optimized, legacy C++ application designed to help square dance callers. It manages the geometric state of dancers, parses complex caller commands (including concepts like "tandem", "phantom", "magic"), executes them to compute new formations, and provides tools for resolving a square (e.g., getting dancers to an "allemande left" or "right and left grand").

Porting this to a modern TypeScript web application is a significant but feasible task. The codebase has clear separation between its core logic, database, and UI layers.

## Core C++ Architecture

### 1. State Representation (`sd.h`, `database.h`)
- **`setup`**: The primary data structure representing the current formation. It includes:
  - `kind` (`setup_kind` enum): The geometric shape of the formation (e.g., `s2x4` for parallel lines, `s_qtag` for a quarter tag, `s1x8` for a tidal wave).
  - `rotation` & `eighth_rotation`: The orientation of the formation.
  - `people`: An array of `personrec` (max 32 for complex phantom/matrix setups).
- **`personrec`**: Represents an individual dancer (or phantom/virtual dancer). It is heavily bit-packed into `id1`, `id2`, and `id3` (`uint32_t`) fields to represent:
  - Facing direction (N/S/E/W).
  - Identity (Boy/Girl, Head/Side, Couple #).
  - Roll and slide history.
  - Dynamic roles (Center/End, Beau/Belle, Leader/Trailer).

### 2. The Calls Database (`sd_calls.txt`, `mkcalls.cpp`, `dbcomp.cpp`)
SD uses a custom domain-specific language to define square dance calls.
- **`sd_calls.txt`**: The human-readable database defining all calls and concepts.
- **`mkcalls.cpp`**: A standalone compiler that parses `sd_calls.txt` and generates a binary file (`sd_calls.dat`).
- **Runtime**: At startup, SD reads the binary database into memory to understand how calls modify formations.

### 3. Parser & Matcher (`sdmatch.cpp`, `sdmatch.h`)
A custom parser processes the user's text input.
- It handles partial matches, wildcards (e.g., `<ANYONE>`, `<ATC>` for "Any Tagging Call"), and fractions.
- It resolves ambiguities (e.g., if the user types "cross", is it the concept "cross" or the call "cross trail thru"?).

### 4. Execution Engine (Various `.cpp` files)
This is the heart of the simulator. It applies calls to the `setup` using complex, table-driven logic.
- **`sdbasic.cpp` / `sdmoves.cpp`**: Core movement algorithms. Resolves collisions, applies fractions, and updates individual dancer positions based on the call definition.
- **`sdtables.cpp` / `sdctable.cpp`**: Massive lookup tables governing how different formations map to each other (e.g., how a `s2x4` becomes an `s_qtag` when specific dancers move).
- **`sdconc.cpp` / `sdconcpt.cpp` / `sdistort.cpp` / `sdtand.cpp`**: Logic for applying "concepts" (meta-calls) like Concentric, Distorted, Phantom, As Couples, and Tandem. These manipulate the setup, apply the sub-call, and then reintegrate the results.

### 5. Utilities & UI
- **`sdgetout.cpp` / `sdpick.cpp`**: Algorithms for searching the database to find random calls, or to find a sequence of calls that resolves the square to a "home" or "allemande left" state.
- **`sdui-win.cpp` / `sdui-tty.cpp` / `sdui-ttu.cpp`**: The platform-specific User Interfaces. These handle displaying ASCII/character graphics for the dancers and managing the input prompt.

---

## TypeScript Web App Porting Strategy

### 1. Phased Migration
Attempting a line-by-line rewrite immediately is risky. A better approach is:
1. **Data Structures**: Define the TS interfaces/classes for `Setup`, `Person`, and Enums.
2. **Database Translation**: Write a TS script to parse `sd_calls.txt` directly into a static JSON/TS file, bypassing the need for a binary `sd_calls.dat` format entirely.
3. **Core Engine**: Port the stateless execution logic (`sdmoves`, `sdbasic`, `sdtables`). 
4. **Parser**: Port `sdmatch` to handle string input and map it to the JSON database definitions.
5. **New UI**: Build a modern React/Vue frontend that visually renders the `Setup` state.

### 2. Handling C++ Specifics in TypeScript
- **Bitwise Operations**: The C++ code makes extensive use of 32-bit (`uint32_t`) and 64-bit (`uint64_t`) bitmasks. 
  - TS `number` supports bitwise operations up to 32 bits safely.
  - For 64-bit flags (like `heritflags`), we must use TS `bigint` (e.g., `0x0000000000000001n`).
- **Memory Management & Pointers**: The C++ code has manual memory management and arrays of pointers. In TS, these will become standard arrays of object references. Garbage collection will be handled automatically. The "cache/recycle" structures in the C++ parser can likely be simplified to standard object instantiation.
- **Lookup Tables**: The massive C-style structs in `sdtables.cpp` can be converted into standard nested TS arrays or objects.

### 3. The Web Frontend
- **Rendering**: Instead of the character-based grid (e.g., `s_qtag` rendering), the web app should use SVG or HTML Canvas to draw squares/circles with directional indicators ("noses").
- **State Management**: The application state is purely the `Setup` and a history log. This maps perfectly to a unidirectional data flow (like Redux or React's `useReducer`), where a "Call" is an Action that produces a new "Setup" State.
- **Input**: A text input box with an autocomplete dropdown (mirroring the original matcher's functionality) will replace the TTY prompt.

### Next Steps for Implementation
1. **Extract Enums/Constants**: Map out `setup_kind`, `dance_level`, and the `CFLAG` / `INHERITFLAG` bitmasks into a TypeScript `types.ts` file.
2. **Build the DB Parser**: Create a Node.js script to read `sd_calls.txt` and spit out a JSON representation.
3. **Port `Setup` Class**: Create the TypeScript equivalent of the `setup` and `personrec` structures.