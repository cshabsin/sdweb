# TypeScript Type Mapping for SD Port

This document outlines how the core C++ data structures from the legacy `SD` codebase are mapped to TypeScript.

## 1. Architectural Pivot: Readable Objects

While the original C++ code (circa 1990) relied on bit-packed integers for performance, the TypeScript port prioritizes **maintainability** and **type safety**. We have replaced bitmasks with readable object properties and string literal types.

### From Bitmasks to Strings
- **Facing**: Instead of `0x808`, we use `'N'`, `'S'`, `'E'`, `'W'`.
- **Gender**: Instead of `0x1`, we use `'Boy'`, `'Girl'`.
- **Roles**: Instead of `ID2_CENTER`, we use `role: 'Center'`.

## 2. Dancer State (`Dancer` Interface)

The fundamental state of a dancer is represented as a TypeScript interface. This replaces the `personrec` struct (which used bit-packed `id1`, `id2`, `id3`).

```typescript
export interface Dancer {
  id: number;           // 0-7 for original 8 dancers
  isPhantom: boolean;
  isVirtual: boolean;   // For composite dancers (Tandem/Couples)
  
  // Geometry & Movement
  facing: Facing;       // 'N' | 'S' | 'E' | 'W'
  moved: boolean;       // Movement history (for roll/slide)
  roll: RollDirection;  // 'Right' | 'Left' | 'Middle' | 'None'
  slide: SlideDirection;// 'Right' | 'Left' | 'None'
  
  // Formation Roles (Dynamically updated per call)
  role?: FormationRole; // 'Center' | 'End'
  subRole?: DynamicRole;// 'Beau' | 'Belle' | 'Lead' | 'Trailer'
  
  // Permanent Identity
  gender: Gender;       // 'Boy' | 'Girl'
  isHead: boolean;      // Original position in the square (Heads/Sides)
}
```

## 3. Formation State (`Setup` Interface)

The `Setup` represents the global state of the formation.

```typescript
export interface Setup {
  kind: SetupKind;         // Enum index (e.g. S2x4)
  rotation: number;        // Units of 90 degrees (0-3)
  eighthRotation: number;  // Units of 45 degrees (0-7)
  people: Dancer[];        // Array of up to 32 dancers
}
```

## 4. Concept Modifiers (`ConceptModifiers`)

Legacy `heritflags` (64-bit bitmasks) are mapped to a flat object of boolean flags. This makes it easy to check if a call is modified by "Left", "Reverse", or "Magic".

```typescript
export interface ConceptModifiers {
  isLeft?: boolean;
  isReverse?: boolean;
  isMagic?: boolean;
  // ... etc
}
```

## 5. Mapping Logic (X, Y)

Coordinates are extracted from the C++ `coordrec` tables into `formations.json`. 
- **Legacy Units**: The C++ code uses "half-dancer" units (e.g., `x = 2` means 1 dancer width from the center).
- **TS Conversion**: We convert these to our standard 44px grid units in `web/src/lib/formations.ts`.
- **Rotation**: Formation rotation is handled by transforming the base coordinates before rendering.

## 6. Parsing Action Strings

Legacy "Action Strings" like `CR1E` are decoded into structured JSON:
- `C` -> `turn: 'CW'`
- `R` -> `roll: 'Right'`
- `1` -> `slotsMoved: 1`
- `E` -> `endFacing: 'E'`
