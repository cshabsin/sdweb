/**
 * SD -- square dance caller's helper (TypeScript Port)
 * Core Type Definitions and Bitmasks
 *
 * This file contains the TypeScript equivalents of the core C++ structures
 * found in sd.h and database.h. It uses Bitwise operations and BigInts
 * to maintain compatibility with the legacy engine's logic.
 */

/**
 * Dance Level - Maps to dance_level enum in database.h
 */
export enum DanceLevel {
  XYZ = 0, // "Mainstream2026"
  Mainstream = 1,
  Plus = 2,
  PQR = 3, // "Plus2026"
  A1 = 4,
  A2 = 5,
  C1 = 6,
  C2 = 7,
  C3A = 8,
  C3 = 9,
  C3X = 10,
  C4A = 11,
  C4 = 12,
  C4X = 13,
  DontShow = 14,
  NonexistentConcept = 15,
}

/**
 * Setup Kind - Maps to setup_kind enum in database.h
 * Represents the geometric shape of a formation.
 */
export enum SetupKind {
  Nothing = 0,
  S1x1, S1x2, S1x3, S2x2, S1x4, SDmd, SStar, STrngl, STrngl4, SBeehive, SVee, SBone6, SShort6,
  S1x5, S1x6, S2x3, S1x2dmd, S2x1dmd, SDbltrngl, SWingedstar6, S1x3p1dmd, S3p1x1dmd, SQtag, SBone,
  S1x8, S2stars, S1x3dmd, S3x1dmd, SSpindle, SHrglass, SDhrglass, SHyperglass, SCrosswave, S2x4,
  S2x5, SD2x5, SNtrgl6cw, SNtrgl6ccw, SNftrgl6cw, SNftrgl6ccw, SNtrglcw, SNtrglccw, SNptrglcw,
  SNptrglccw, SNxtrglcw, SNxtrglccw, Spgdmdcw, Spgdmdccw, S1x4dmd, SWqtag, SDeep2x1dmd, SWhrglass,
  SRigger, S3x3, S3x4, S2x6, S2x7, SD2x7, S2x9, Sd3x4, Sd4x5, SSpindle12, S1p5x8, S1p5x4,
  Sfudgy2x6l, Sfudgy2x6r, S2x8, S4x4, S1x10, S1x12, S1x14, S1x16, SC1phan, SBigblob, SPtpd,
  S3dmd, S4dmd, S3ptpd, S4ptpd, S2x2dmd, STrngl8, S4p2x1dmd, Splinepdmd, Splinedmd, Slinepdmd,
  Slinedmd, Slinebox, Slinejbox, Slinevbox, Slineybox, Slinefbox, Sdbltrnglu, Sdbltrngl4, Sboxdmd,
  Sboxpdmd, Sdmdpdmd, SHsqtag, SDmdlndmd, SHqtag, SWingedstar, SWingedstar12, SWingedstar16,
  SBarredstar, SBarredstar12, SBarredstar16, SGalaxy, SBigh, SBigx, S3x6, S3x8, S4x5, S4x6,
  S4x8, S2x10, S2x12, SDeepqtg, SDeepbigqtg, SWiderigger, SRigger12, SDeepxwv, S3oqtg, SThar,
  SAlamo, Sx4dmd, Sx4dmdbone, SHyperbone, SHyper3x4, STinyhyperbone, SBighyperbone, S8x8,
  Sxequlize, Sx1x6, S1x4_1x6, S1x4_1x8, S1x6_1x8, Sx1x8, Sx1x16, SHypergal, SHyper4x8a,
  SHyper4x8b, SHyper3x8, SHyper2x16, S323, S343, S3223, S525, S545, S3x5, S434, Sh545, S23232,
  S3mdmd, S3mptpd, S4mdmd, S4mptpd, SBigbigh, SBigbigx, SBigrig, SBighrgl, SBigdhrgl, SBigbone,
  SDblbone6, SBigdmd, SBigptpd, S5x1dmd, S1x5dmd, SBig3dmd, SBig4dmd, SDblxwave, SDblthar,
  SDblalamo, SDblspindle, SDblbone, SDblrig, SDeadConcentric, SNormalConcentric,
  NUM_SETUP_KINDS
}

/**
 * Direction Bitmasks - from id1 in sd.h
 */
export const DirectionBits = {
  BIT_PERSON:   0x00000800,
  BIT_ACT_PHAN: 0x00000400,
  BIT_TANDVIRT: 0x00000200,
  
  // These are relative to North=0, East=90CW, etc.
  D_MASK:       0x0000080B,
  D_NORTH:      0x00000808, // Octal 010
  D_SOUTH:      0x0000080A, // Octal 012
  D_EAST:       0x00000801, // Octal 001
  D_WEST:       0x00000803, // Octal 003
} as const;

/**
 * ID1 Bits - Frequently changing state (facing, roll, slide)
 */
export const ID1_BITS = {
  OVERCAST_BIT:     0x40000000,
  NSLIDE_MASK:      0x30000000,
  SLIDE_IS_R:       0x10000000,
  SLIDE_IS_L:       0x20000000,
  
  PERSON_MOVED:     0x08000000,
  NROLL_MASK:       0x0E000000,
  ROLL_DIRMASK:     0x06000000,
  ROLL_IS_R:        0x02000000,
  ROLL_IS_L:        0x04000000,
  ROLL_IS_M:        0x06000000,
  
  STABLE_ENAB:      0x01000000,
  XPID_MASK:        0x000007C0, // 5 bits for 0-31 IDs
} as const;

/**
 * ID2 Bits - Evaluation bits (Center, End, Lead, Trailer, Beau, Belle)
 * These are updated from geometry at the start of a call.
 */
export const ID2_BITS = {
  CTR2:         0x80000000,
  BELLE:        0x40000000,
  BEAU:         0x20000000,
  CTR6:         0x10000000,
  TRAILER:      0x02000000,
  LEAD:         0x01000000,
  CENTER:       0x00002000,
  END:          0x00001000,
  CTR4:         0x00000800,
  
  // Permanent Identity Bits (Gender/Home)
  PERM_BOY:     0x00000002,
  PERM_GIRL:    0x00000001,
  PERM_HEAD:    0x00000008,
  PERM_SIDE:    0x00000004,
} as const;

/**
 * ID3 Bits - Proximity and unsymmetrical selectors
 */
export const ID3_BITS = {
  NEARCOL:      0x80000000,
  NEARLINE:     0x40000000,
  NEARBOX:      0x20000000,
  FARCOL:       0x08000000,
  FARLINE:      0x04000000,
  FARBOX:       0x02000000,
  
  FACEFRONT:    0x00000200,
  FACEBACK:     0x00000100,
  FACELEFT:     0x00000080,
  FACERIGHT:    0x00000040,
} as const;

/**
 * 64-bit Heritable Flags (heritflags in C++)
 * Used for concept modifiers like "Left", "Magic", "Diamond".
 * 
 * CRITICAL: These MUST be used with BigInt literals (e.g. `n`) and 
 * bitwise operators on BigInts.
 */
export const InheritFlags = {
  Diamond:    1n << 0n,
  Reverse:    1n << 1n,
  Left:       1n << 2n,
  Funny:      1n << 3n,
  Intlk:      1n << 4n,
  Magic:      1n << 5n,
  Grand:      1n << 6n,
  Matrix12:   1n << 7n,
  Matrix16:   1n << 8n,
  Cross:      1n << 9n,
  Single:     1n << 10n,
  SingleFile: 1n << 11n,
  Half:       1n << 12n,
  LastHalf:   1n << 13n,
  Rewind:     1n << 14n,
  Straight:   1n << 15n,
  Twisted:    1n << 16n,
  Fractal:    1n << 17n,
  Fast:       1n << 18n,
} as const;

/**
 * Person Record - The fundamental state of a dancer.
 */
export type Person = {
  /** Facing, roll, slide, moved bits (see ID1_BITS) */
  id1: number; 
  /** Role (center/end), gender, permanent identity bits (see ID2_BITS) */
  id2: number; 
  /** Proximity, relative facing, unsymmetrical bits (see ID3_BITS) */
  id3: number; 
};

/**
 * Setup - The geometric state of a formation.
 */
export type Setup = {
  kind: SetupKind;
  rotation: number;        // Units of 90 degrees
  eighthRotation: number;  // Units of 45 degrees
  people: Person[];        // Up to 32 dancers
};
