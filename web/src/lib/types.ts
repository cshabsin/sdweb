/**
 * SD -- square dance caller's helper (TypeScript Port)
 * Core Type Definitions and Bitmasks
 */

// From database.h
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

// From database.h - SetupKind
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

// From sd.h - Facing directions and PIDs
export const DIR_MASK = 0x0000080BU; // BIT_PERSON | 3
export enum Direction {
  North = 0x00000808U, // BIT_PERSON | 010U (octal 8)
  South = 0x0000080AU, // BIT_PERSON | 012U (octal 10)
  East  = 0x00000801U, // BIT_PERSON | 001U (octal 1)
  West  = 0x00000803U, // BIT_PERSON | 003U (octal 3)
}

// 64-bit Heritable Flags (heritflags in C++)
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
  // ... more flags can be added as needed
} as const;

export type Person = {
  id1: number; // facing, roll, slide, moved bits
  id2: number; // role (center/end), gender, home position bits
  id3: number; // proximity, relative facing bits
};

export type Setup = {
  kind: SetupKind;
  rotation: number;
  eighthRotation: number;
  people: Person[];
};
