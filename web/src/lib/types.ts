/**
 * SD -- square dance caller's helper (TypeScript Port)
 * Readable Type Definitions
 */

export enum DanceLevel {
  Mainstream = 'Mainstream',
  Plus = 'Plus',
  A1 = 'A1',
  A2 = 'A2',
  C1 = 'C1',
  C2 = 'C2',
  C3A = 'C3A',
  C3 = 'C3',
  C4 = 'C4',
  // ... others as needed
}

export type Facing = 'N' | 'S' | 'E' | 'W';
export type Gender = 'Boy' | 'Girl';
export type FormationRole = 'Center' | 'End';
export type DynamicRole = 'Beau' | 'Belle' | 'Lead' | 'Trailer';
export type RollDirection = 'Right' | 'Left' | 'Middle' | 'None';
export type SlideDirection = 'Right' | 'Left' | 'None';

/**
 * Setup Kind - Represents the geometric shape of a formation.
 * (e.g. "2x4" for parallel lines, "QTag" for a quarter tag)
 */
export enum SetupKind {
  Nothing = 'Nothing',
  S1x1 = '1x1',
  S1x2 = '1x2',
  S2x2 = '2x2',
  S1x4 = '1x4',
  S2x4 = '2x4',
  SQtag = 'QTag',
  SDmd = 'Diamond',
  // ... this list is long, we can expand it as we implement specific formations
}

/**
 * Dancer - The fundamental state of an individual dancer.
 * Replaces the bit-packed id1, id2, id3 fields.
 */
export interface Dancer {
  id: number;           // 0-7 for original 8 dancers
  isPhantom: boolean;
  isVirtual: boolean;   // For tandem/couples composite dancers
  
  // Geometry & Movement
  facing: Facing;
  moved: boolean;
  roll: RollDirection;
  slide: SlideDirection;
  
  // Formation Roles
  role?: FormationRole;
  subRole?: DynamicRole;
  
  // Permanent Identity
  gender: Gender;
  isHead: boolean;      // Original position in the square
}

/**
 * ConceptModifiers - Flags for meta-calls like "Left" or "Magic".
 * Replaces the 64-bit heritflags.
 */
export interface ConceptModifiers {
  isLeft?: boolean;
  isReverse?: boolean;
  isMagic?: boolean;
  isDiamond?: boolean;
  isFunny?: boolean;
  isGrand?: boolean;
  isSingle?: boolean;
  isSingleFile?: boolean;
  isTandem?: boolean;
  // ... more as needed
}

/**
 * Setup - The global state of the formation.
 */
export interface Setup {
  kind: SetupKind;
  rotation: number;        // Multiples of 90 degrees
  eighthRotation: number;  // Multiples of 45 degrees
  people: Dancer[];        // Up to 32 dancers (including phantoms)
}
