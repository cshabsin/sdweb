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
}

export type Facing = 'N' | 'S' | 'E' | 'W';
export type Gender = 'Boy' | 'Girl';
export type FormationRole = 'Center' | 'End';
export type DynamicRole = 'Beau' | 'Belle' | 'Lead' | 'Trailer';
export type RollDirection = 'Right' | 'Left' | 'Middle' | 'None';
export type SlideDirection = 'Right' | 'Left' | 'None';

/**
 * Setup Kind - Represents the geometric shape of a formation.
 * These match the enum order in database.h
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
 * String names for SetupKind, mapping to the 's...' names in the C++ code.
 * Used for coordinate lookup.
 */
export const SetupKindNames: string[] = [
  "snothing", "s1x1", "s1x2", "s1x3", "s2x2", "s1x4", "sdmd", "s_star", "s_trngl", "s_trngl4", 
  "sbeehive", "svee", "s_bone6", "s_short6", "s1x5", "s1x6", "s2x3", "s_1x2dmd", "s_2x1dmd", 
  "sdbltrngl", "s_wingedstar6", "s1x3p1dmd", "s3p1x1dmd", "s_qtag", "s_bone", "s1x8", "s_2stars", 
  "s1x3dmd", "s3x1dmd", "s_spindle", "s_hrglass", "s_dhrglass", "s_hyperglass", "s_crosswave", 
  "s2x4", "s2x5", "sd2x5", "s_ntrgl6cw", "s_ntrgl6ccw", "s_nftrgl6cw", "s_nftrgl6ccw", 
  "s_ntrglcw", "s_ntrglccw", "s_nptrglcw", "s_nptrglccw", "s_nxtrglcw", "s_nxtrglccw", 
  "spgdmdcw", "spgdmdccw", "s1x4dmd", "swqtag", "sdeep2x1dmd", "swhrglass", "s_rigger", 
  "s3x3", "s3x4", "s2x6", "s2x7", "sd2x7", "s2x9", "sd3x4", "sd4x5", "s_spindle12", 
  "s1p5x8", "s1p5x4", "sfudgy2x6l", "sfudgy2x6r", "s2x8", "s4x4", "s1x10", "s1x12", 
  "s1x14", "s1x16", "s_c1phan", "s_bigblob", "s_ptpd", "s3dmd", "s4dmd", "s3ptpd", "s4ptpd", 
  "s2x2dmd", "s_trngl8", "s4p2x1dmd", "splinepdmd", "splinedmd", "slinepdmd", "slinedmd", 
  "slinebox", "slinejbox", "slinevbox", "slineybox", "slinefbox", "sdbltrnglu", "sdbltrngl4", 
  "sboxdmd", "sboxpdmd", "sdmdpdmd", "s_hsqtag", "s_dmdlndmd", "s_hqtag", "s_wingedstar", 
  "s_wingedstar12", "s_wingedstar16", "s_barredstar", "s_barredstar12", "s_barredstar16", 
  "s_galaxy", "s_bigh", "s_bigx", "s3x6", "s3x8", "s4x5", "s4x6", "s4x8", "s2x10", "s2x12", 
  "s_deepqtg", "s_deepbigqtg", "s_widerigger", "s_rigger12", "s_deepxwv", "s3oqtg", "s_thar", 
  "s_alamo", "sx4dmd", "sx4dmdbone", "s_hyperbone", "s_hyper3x4", "s_tinyhyperbone", 
  "s_bighyperbone", "s8x8", "sxequlize", "sx1x6", "s1x4_1x6", "s1x4_1x8", "s1x6_1x8", 
  "sx1x8", "sx1x16", "s_hypergal", "s_hyper4x8a", "s_hyper4x8b", "s_hyper3x8", "s_hyper2x16", 
  "s323", "s343", "s3223", "s525", "s545", "s3x5", "s434", "sh545", "s23232", "s3mdmd", 
  "s3mptpd", "s4mdmd", "s4mptpd", "s_bigbigh", "s_bigbigx", "s_bigrig", "s_bighrgl", 
  "s_bigdhrgl", "s_bigbone", "sdblbone6", "s_bigdmd", "s_bigptpd", "s5x1dmd", "s1x5dmd", 
  "s_big3dmd", "s_big4dmd", "sdblxwave", "sdblthar", "sdblalamo", "sdblspindle", "sdblbone", 
  "sdblrig", "s_deadconcentric", "s_normalconcentric"
];

export interface Dancer {
  id: number;           // 0-7 for original 8 dancers
  isPhantom: boolean;
  isVirtual: boolean;
  facing: Facing;
  moved: boolean;
  roll: RollDirection;
  slide: SlideDirection;
  role?: FormationRole;
  subRole?: DynamicRole;
  gender: Gender;
  isHead: boolean;
}

export interface Setup {
  kind: SetupKind;
  rotation: number;        // Units of 90 degrees
  eighthRotation: number;  // Units of 45 degrees
  people: Dancer[];
}
