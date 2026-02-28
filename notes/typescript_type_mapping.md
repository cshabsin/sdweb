# TypeScript Type Mapping for SD Port

This document outlines how the core C++ data structures from the legacy `SD` codebase are mapped to TypeScript.

## 1. Bitwise Strategy

The original C++ code relies heavily on bit-packed 32-bit (`uint32_t`) and 64-bit (`uint64_t`) integers for performance and compact state representation.

### 32-bit Fields (`id1`, `id2`, `id3`)
Standard JavaScript `number` types are used for these. Bitwise operations in JS (`&`, `|`, `^`, `~`, `<<`, `>>`) operate on 32-bit signed integers. Since the C++ code uses unsigned 32-bit integers, we use the unsigned right shift (`>>>`) when necessary to maintain the unsigned behavior in JS.

*   **`id1`**: High-frequency state. Contains facing direction, roll direction, slide direction, and movement history.
*   **`id2`**: Evaluation state. Contains role-based flags (Center, End, Beau, Belle) and permanent identity (Gender, Home position).
*   **`id3`**: Proximity and selector state. Used for complex calls like "Near 2" or "Far Line".

### 64-bit Fields (`heritflags`)
JavaScript `number` cannot safely represent 64-bit integers for bitwise operations (it is limited to 31/32 bits). We use **`BigInt`** for these fields.

*   **Example**: `1n << 2n` for the `Left` inheritance flag.
*   **Important**: All operations on these flags must use BigInt literals. Mixing `number` and `BigInt` will throw a TypeError.

## 2. Dancer State (`Person` Type)

In the C++ code, `personrec` is a simple struct of three `uint32_t`. In TypeScript, we represent this as an object:

```typescript
export type Person = {
  id1: number; // State: Facing, Roll, Slide, XPID
  id2: number; // Role: Center/End, Beau/Belle, Perm ID
  id3: number; // Proximity: Near/Far, Face Front/Back
};
```

### Identity (XPID)
The `XPID` (Extended Person ID) is a 5-bit field in `id1` (mask `0x7C0`).
- `0-7`: Original 8 dancers.
- `8-15`: Virtual/Tandem dancers.
- `16-31`: Active phantoms.

## 3. Formation State (`Setup` Type)

The `Setup` represents the global state of the square.

```typescript
export type Setup = {
  kind: SetupKind;         // The geometric arrangement (e.g. Parallel Lines)
  rotation: number;        // Multiples of 90 degrees
  eighthRotation: number;  // Multiples of 45 degrees
  people: Person[];        // Array of up to 32 people (including phantoms)
};
```

## 4. Directional Constants

Directions are encoded in the low bits of `id1`. We maintain the original octal-based bit patterns for compatibility with existing lookup tables.

| Direction | Pattern (Hex) | Description |
|-----------|---------------|-------------|
| North     | `0x...808`    | Octal 010   |
| South     | `0x...80A`    | Octal 012   |
| East      | `0x...801`    | Octal 001   |
| West      | `0x...803`    | Octal 003   |

## 5. Porting Guidance

When porting logic from `.cpp` files:
1.  **Bitwise Math**: Keep it identical. `(person.id1 & ID1_BITS.NROLL_MASK)` works the same in TS.
2.  **Lookup Tables**: Convert large C arrays/structs into `const` objects or nested arrays in TS.
3.  **Predicates**: C++ uses function pointers for predicates. In TS, these will be a map of functions: `const Predicates: Record<string, PredicateFn> = { ... }`.
