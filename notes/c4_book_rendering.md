# C4 Book Rendering Analysis

This document analyzes the rendering strategy found in the `c4/book/calls/` HTML files. This legacy system uses a surprisingly robust grid-based SVG generation model that we can adopt for the TypeScript port.

## 1. The "Formation TeX" DSL
The HTML contains hidden strings (presumably for a backend generator) that describe the formation state:
- **Example:** `\sxhBBBstwelve{b4w,g3e,b5w,g2e,b6w,g1e}`
- **Tokens:**
  - `b[n][dir]`: Boy (e.g., `b4w` is Boy 4 facing West).
  - `g[n][dir]`: Girl (e.g., `g3e` is Girl 3 facing East).
  - `.+.`: Empty grid cell (Phantom).
  - Directions: `n` (North), `s` (South), `e` (East), `w` (West).
- **Commands:**
  - `\sxhlines`, `\syhlines`, `\sxvlines`: Dictate the layout logic (Horizontal/Vertical, Side-by-Side/Tandem).

## 2. Visual Style Guide
The SVG follows a strict symbolic language:
- **Boys:** `rect` (18x18 pixels).
- **Girls:** `circle` (radius 9).
- **Facing Direction ("The Nose"):** A small black `circle` (radius 3) on the edge of the shape.
- **Labels:** Centered `text` (numbers 1-4 or letters A-D).
- **Colors (Dancer Tracking):**
  - Dancer 1: `lightskyblue`
  - Dancer 2: `orange` / `yellow`
  - Dancer 3: `lightgreen`
  - Dancer 4: `lightcoral`
  - Dancer 5: `yellow`
  - Dancer 6: `mediumpurple`

## 3. Grid Logic (The "Magic Numbers")
By analyzing the absolute coordinates in the SVGs, we can reverse-engineer the coordinate system:
- **Origin Offset:** The first cell starts at `(41, 41)`.
- **Dancer Size:** 18px.
- **Cell Spacing:** The next cell is at `85`. (`85 - 41 = 44`).
- **Grid Unit:** **44 pixels**.
- **Calculated Grid:**
  - Column 0: 41
  - Column 1: 85
  - Column 2: 129
  - Column 3: 173
  - Row 0: 41
  - Row 1: 85
  - ... and so on.

## 4. Implementation Strategy for TS
- **Renderer Component:** We can build a React/SVG component that takes a grid of `Dancer` objects and maps them to these 44px units.
- **State Interpolation:** While the book uses static snapshots (Part 1, Finished), we can use the dancer IDs to animate transitions between these grid points.
- **Phantoms:** We can render the `+` symbol for empty spots when the `setup` includes phantoms (common in 3x1 and 1x3 concepts).
